import { Router } from "express";
import { addToCartValidator } from "../validators/cart.validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { addToCart, getCart } from "../controller/cart.controller.js";

const router = Router();

// req.body = { productId,quantity,size}
router.post("/", authenticate, addToCartValidator, addToCart);

// get cart
router.get("/", authenticate, getCart);

export default router;
