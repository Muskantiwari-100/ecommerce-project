const express = require("express");
const router = express.Router();

const Order = require("../models/order");


// Create Order
router.post("/", async (req, res) => {
    try {
        const { userId, items, totalAmount } = req.body;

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
router.get("/:userId", async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.params.userId
        }).populate("items.productId");

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Order Status
router.put("/:orderId", async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findById(req.params.orderId);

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