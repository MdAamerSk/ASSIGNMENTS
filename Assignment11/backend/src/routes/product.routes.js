import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
    createProductValidator,
    getProductByIdValidator,
    getProductsValidator
} from "../validators/product.validator.js";
import { createProduct, getProductById, getProducts } from "../controllers/product.controller.js";

const router = Router();

router.get("/", getProductsValidator, getProducts);
router.get("/:id", getProductByIdValidator, getProductById);
router.post("/", authenticate, createProductValidator, createProduct);

export default router;
