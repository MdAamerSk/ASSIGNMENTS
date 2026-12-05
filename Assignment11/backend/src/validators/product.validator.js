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

export const getProductByIdValidator = [
    param("id")
        .trim()
        .isMongoId().withMessage("Invalid product ID"),

    handleValidationErrors
];
