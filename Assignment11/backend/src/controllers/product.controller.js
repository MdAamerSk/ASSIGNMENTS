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
