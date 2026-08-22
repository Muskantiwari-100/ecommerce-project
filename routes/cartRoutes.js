const express = require("express");
const Cart = require("../models/Cart");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Add product to cart
router.post("/:userId", async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        let cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            cart = new Cart({
                userId: req.params.userId,
                items: [{ productId, quantity: quantity || 1 }]
            });
        } else {
            const existingItem = cart.items.find(
                item => item.productId.toString() === productId
            );

            if (existingItem) {
                existingItem.quantity += quantity || 1;
            } else {
                cart.items.push({
                    productId,
                    quantity: quantity || 1
                });
            }
        }

        const savedCart = await cart.save();

        res.status(201).json(savedCart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.get("/:userId", authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId })
            .populate("items.productId");

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.delete("/:userId/:productId", authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        cart.items = cart.items.filter(
            item => item.productId.toString() !== req.params.productId
        );

        await cart.save();

        res.json({
            message: "Product removed from cart",
            cart
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.put("/:userId/:productId", authMiddleware, async (req, res) => {
    try {
        const { quantity } = req.body;

        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        const item = cart.items.find(
            item => item.productId.toString() === req.params.productId
        );

        if (!item) {
            return res.status(404).json({ message: "Product not found in cart" });
        }

        item.quantity = quantity;

        await cart.save();

        res.json({
            message: "Cart quantity updated",
            cart
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;