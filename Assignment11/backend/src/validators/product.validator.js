import { body, param, query, validationResult } from "express-validator";

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Validation failed",
            errors: errors.array()
        });
    }
    next();
};

export const createProductValidator = [
    body("name")
        .trim()
        .notEmpty().withMessage("Product name is required").bail()
        .isString().withMessage("Product name must be a valid string")
        .isLength({ min: 2, max: 120 }).withMessage("Product name must be between 2 and 120 characters"),

    body("description")
        .trim()
        .notEmpty().withMessage("Product description is required").bail()
        .isString().withMessage("Product description must be a valid string")
        .isLength({ min: 10, max: 2000 }).withMessage("Product description must be between 10 and 2000 characters"),

    body("price")
        .notEmpty().withMessage("Product price is required").bail()
        .isFloat({ min: 0 }).withMessage("Product price must be a non-negative number")
        .toFloat(),

    body("category")
        .trim()
        .notEmpty().withMessage("Product category is required").bail()
        .isString().withMessage("Product category must be a valid string"),

    body("stock")
        .optional()
        .isInt({ min: 0 }).withMessage("Stock must be a non-negative integer")
        .toInt(),

    body("images")
        .optional()
        .isArray().withMessage("Images must be an array of strings"),

    body("images.*")
        .optional()
        .isString().withMessage("Each image entry must be a string").bail()
        .trim()
        .notEmpty().withMessage("Image URL cannot be empty"),

    handleValidationErrors
];

export const getProductsValidator = [
    query("page")
        .optional()
        .isInt({ min: 1 }).withMessage("Page must be a positive integer"),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 }).withMessage("Limit must be an integer between 1 and 100"),

    handleValidationErrors
];

const productIdRule = () =>
    param("id")
        .trim()
        .isMongoId().withMessage("Invalid product ID");

const productIdParamValidator = [
    productIdRule(),
    handleValidationErrors
];

export const getProductByIdValidator = productIdParamValidator;

export const deleteProductValidator = productIdParamValidator;

const UPDATABLE_PRODUCT_FIELDS = ["name", "description", "price", "category", "stock", "images"];

export const updateProductValidator = [
    productIdRule(),

    body().custom((value) => {
        if (!value || typeof value !== "object" || Array.isArray(value)) {
            throw new Error("Request body must be a JSON object");
        }
        const hasUpdatableField = UPDATABLE_PRODUCT_FIELDS.some((field) => value[field] !== undefined);
        if (!hasUpdatableField) {
            throw new Error("At least one product field must be provided for update");
        }
        return true;
    }),

    body("name")
        .optional()
        .isString().withMessage("Product name must be a valid string").bail()
        .trim()
        .notEmpty().withMessage("Product name cannot be empty").bail()
        .isLength({ min: 2, max: 120 }).withMessage("Product name must be between 2 and 120 characters"),

    body("description")
        .optional()
        .isString().withMessage("Product description must be a valid string").bail()
        .trim()
        .notEmpty().withMessage("Product description cannot be empty").bail()
        .isLength({ min: 10, max: 2000 }).withMessage("Product description must be between 10 and 2000 characters"),

    body("price")
        .optional()
        .notEmpty().withMessage("Product price cannot be empty").bail()
        .isFloat({ min: 0 }).withMessage("Product price must be a non-negative number")
        .toFloat(),

    body("category")
        .optional()
        .isString().withMessage("Product category must be a valid string").bail()
        .trim()
        .notEmpty().withMessage("Product category cannot be empty"),

    body("stock")
        .optional()
        .isInt({ min: 0 }).withMessage("Stock must be a non-negative integer")
        .toInt(),

    body("images")
        .optional()
        .isArray().withMessage("Images must be an array of strings"),

    body("images.*")
        .optional()
        .isString().withMessage("Each image entry must be a string").bail()
        .trim()
        .notEmpty().withMessage("Image URL cannot be empty"),

    handleValidationErrors
];
