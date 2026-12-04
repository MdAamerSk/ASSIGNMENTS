import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { createProductValidator, getProductsValidator } from "../validators/product.validator.js";
import { createProduct, getProducts } from "../controllers/product.controller.js";

const router = Router();

router.get("/", getProductsValidator, getProducts);
router.post("/", authenticate, createProductValidator, createProduct);

export default router;
