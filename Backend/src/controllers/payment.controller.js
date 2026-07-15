import razorpay from "../services/razorpay.service.js";
import paymentModel from "../models/payment.model.js";
import orderModel from "../models/order.model.js";
import cartModel from "../models/Cart.model.js";
import productModel from "../models/product.model.js";
import userModel from "../models/user.model.js";
import crypto from "crypto";



export const createPayment = async function (req, res) {

    try {

        const { amount, orderId } = req.body;

        // These options will come from frontend
        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`
        };

        const razorpayOrder = await razorpay.orders.create(
            options
        );

        const payment = await paymentModel.create({

            userId: req.user._id,
            orderId: orderId,
            razorpayOrderId: razorpayOrder.id,
            amount: amount,
            currency: "INR"
        });

        return res.status(200).json({
            message: "Payment order created",
            payment,
            razorpayOrder
        });

    }

    catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }


}

export const verifyPayment = async function (req, res) {
    try {

        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const secret = (process.env.RAZORPAY_SECRET || '').trim();
        const generatedSignature = crypto
            .createHmac(
                "sha256",
                secret
            )
            .update(
                razorpay_order_id + "|" + razorpay_payment_id
            )
            .digest("hex");

        // Use timingSafeEqual to compare signatures when possible
        let signaturesMatch = false;
        try {
            const a = Buffer.from(generatedSignature, 'hex');
            const b = Buffer.from(String(razorpay_signature).trim(), 'hex');
            if (a.length === b.length && a.length > 0) {
                signaturesMatch = crypto.timingSafeEqual(a, b);
            }
        } catch (e) {
            signaturesMatch = false;
        }

        if (!signaturesMatch) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }

        const payment = await paymentModel.findOneAndUpdate(
            {
                razorpayOrderId: razorpay_order_id
            },
            {
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature,
                status: "paid"
            },
            {
                new: true
            }
        );

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment record not found"
            });
        }

        const updatedOrder = await orderModel.findByIdAndUpdate(
            payment.orderId,
            {
                paymentId: razorpay_payment_id,
                paymentStatus: "Paid"
            },
            {
                returnDocument: "after"
            }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        await cartModel.findOneAndUpdate(
            {
                user: payment.userId
            },
            {
                $set: { items: [] }
            },
            {
                returnDocument:"after"
            }
        );


        const user=await userModel.findById(updatedOrder.userId);
        console.log(user);
        user.ordersCount+=1;
        await user.save();


        for (const item of updatedOrder.items || []) {

            const product = await productModel.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            if (product.stock < item.qty) {
                return res.status(400).json({
                    success: false,
                    message: `${product.title} is out of stock`
                });
            }

            await productModel.findByIdAndUpdate(
                item.productId,
                {
                    $inc: {
                        stock: -item.qty,
                        totalSold: item.qty
                    }
                }
            );
        }
        

        return res.status(200).json({
            success: true,
            message: "Payment verified successfully",
            payment,
            order: updatedOrder
        });


    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Verification failed",
            error: err.message
        });

    }
};

