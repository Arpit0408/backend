import { Router } from "express";
import {
  createProductValidator,
  unlistProductValidator,
  listProductValidator,
} from "../validators/product.validator.js";
import {
  authenticate,
  authenticateSeller,
} from "../middlewares/auth.middleware.js";
import {
  createProduct,
  listAllProducts,
  unlistProduct
} from "../controller/product.controller.js";
import multer from "multer";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: 5,
    fileSize: 1 * 1024 * 1024, // 1MB
  },
});

// post api /api/products access only to seller

router.post(
  "/",
  authenticate,
  authenticateSeller,
  upload.array("images"),
  (req, res, next) => {
    req.body?.price && (req.body.price = JSON.parse(req.body.price));
    req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes));
    next();
  },
  createProductValidator,
  createProduct,
);

// get all products
router.get("/", authenticate, listAllProducts);


// unlist a product
router.patch("/unlist/:id", authenticate, authenticateSeller, unlistProductValidator, unlistProduct)


// list a product
router.patch("/unlist/:id", authenticate, authenticateSeller, listProductValidator, unlistProduct)
export default router;
