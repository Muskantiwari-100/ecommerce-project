const express = require("express");
const router = express.Router();

const Order = require("../models/order");
const authMiddleware = require("../middleware/authMiddleware");

// Create Order
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { items, totalAmount } = req.body;
const userId = req.user.id;
console.log("JWT USER:", req.user);
        const order = new Order({
            userId,
            items,
            totalAmount
        });

        await order.save();

        res.status(201).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// Get User Orders
router.get("/:userId", authMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.id
        }).populate("items.productId");

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Order Status
router.put("/:orderId", authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;

const order = await Order.findOne({
    _id: req.params.orderId,
    userId: req.user.id
});
        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        order.status = status;

        await order.save();

        res.json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;