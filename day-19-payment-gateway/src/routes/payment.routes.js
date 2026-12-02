import express from "express";
import productModel from "../models/product.model.js";
import razorpayInstance from "../config/razorpay.js";
import paymentModel from "../models/payment.model.js";
import config from "../config/config.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
const router = express.Router();

router.post("/:productId/order", async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    const order = await razorpayInstance.orders.create({
      amount: product.price.amount * 100,
      currency: product.price.currency,
      receipt: `order_rcptid_${productId}`,
      notes: {
        productId: productId,
        productTitle: product.title,
      },
    });

    await paymentModel.create({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      productId: product._id,
      status: "pending",
    });

    res.status(201).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: config.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create order", error: error.message });
  }
});

router.post("/verify", async (req, res) => {
  try {
    const { orderId, paymentId, signature } = req.body;
    const payment = await paymentModel.findOne({
      orderId: orderId,
      status: "pending",
    });
    if (!payment) {
      return res
        .status(404)
        .json({ message: "Payment not found or already verified" });
    }
    const isValid = validatePaymentVerification(
      {
        order_id: orderId,
        payment_id: paymentId,
      },
      signature,
      config.RAZORPAY_KEY_SECRET,
    );
    if (!isValid) {
      return res.status(400).json({ message: "Invalid payment verification" });
    }

    await paymentModel.updateOne(
      { orderId: orderId },
      { $set: { status: "completed", paymentId: paymentId, signature: signature } },
    );
    return res.status(200).json({ message: "Payment verified successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Payment verification failed", error: error.message });
  }
});

export default router;
