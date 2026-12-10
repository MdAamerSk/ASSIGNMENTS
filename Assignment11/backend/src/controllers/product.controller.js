import productModel from "../models/product.model.js";

export async function createProduct(req, res) {
    try {
        const { name, description, price, category, stock, images } = req.body;
        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized: user identity missing"
            });
        }

        const productData = {
            name,
            description,
            price,
            category,
            createdBy: userId
        };

        if (stock !== undefined) {
            productData.stock = stock;
        }

        if (images !== undefined) {
            productData.images = images;
        }

        const product = await productModel.create(productData);

        return res.status(201).json({
            message: "Product created successfully",
            data: {
                product
            }
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                error: error.message
            });
        }

        console.error("Create product error:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

export async function getProducts(req, res) {
    try {
        const rawPage = Number.parseInt(req.query.page, 10);
        const rawLimit = Number.parseInt(req.query.limit, 10);

        const page = Number.isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;
        const limit = Number.isNaN(rawLimit) || rawLimit < 1 ? 10 : Math.min(rawLimit, 100);
        const skip = (page - 1) * limit;

        const [products, totalProducts] = await Promise.all([
            productModel
                .find()
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .populate("createdBy", "name email")
                .lean(),
            productModel.countDocuments()
        ]);

        const totalPages = Math.ceil(totalProducts / limit);

        return res.status(200).json({
            message: "Products fetched successfully",
            data: {
                products,
                pagination: {
                    totalProducts,
                    totalPages,
                    currentPage: page,
                    limit,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1 && totalPages > 0
                }
            }
        });
    } catch (error) {
        console.error("Get products error:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

export async function getProductById(req, res) {
    try {
        const { id } = req.params;

        const product = await productModel
            .findById(id)
            .populate("createdBy", "name email")
            .lean();

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product fetched successfully",
            data: {
                product
            }
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        console.error("Get product by id error:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

const UPDATABLE_PRODUCT_FIELDS = ["name", "description", "price", "category", "stock", "images"];

export async function updateProduct(req, res) {
    try {
        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized: user identity missing"
            });
        }

        const { id } = req.params;
        const updates = {};

        for (const field of UPDATABLE_PRODUCT_FIELDS) {
            if (req.body?.[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "At least one valid product field must be provided for update"
            });
        }

        const product = await productModel
            .findByIdAndUpdate(
                id,
                { $set: updates },
                {
                    returnDocument: "after",
                    runValidators: true
                }
            )
            .populate("createdBy", "name email")
            .lean();

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product updated successfully",
            data: {
                product
            }
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                error: error.message
            });
        }

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        console.error("Update product error:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

export async function deleteProduct(req, res) {
    try {
        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized: user identity missing"
            });
        }

        const { id } = req.params;

        const product = await productModel
            .findByIdAndDelete(id)
            .populate("createdBy", "name email")
            .lean();

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        return res.status(200).json({
            message: "Product deleted successfully",
            data: {
                product
            }
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        console.error("Delete product error:", error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}
