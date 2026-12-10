import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
    createProductValidator,
    deleteProductValidator,
    getProductByIdValidator,
    getProductsValidator,
    updateProductValidator
} from "../validators/product.validator.js";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/product.controller.js";

const router = Router();

router.get("/", getProductsValidator, getProducts);
router.get("/:id", getProductByIdValidator, getProductById);
router.post("/", authenticate, createProductValidator, createProduct);
router.put("/:id", authenticate, updateProductValidator, updateProduct);
router.delete("/:id", authenticate, deleteProductValidator, deleteProduct);

export default router;
