// src/controllers/OrderController.js
const OrderService = require('../services/OrderService');
const { validationResult } = require('express-validator');

class OrderController {
    constructor() {
        this.orderService = new OrderService();
    }

    createOrder = async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const order = await this.orderService.createOrder(req.user.id, req.body);
            res.status(201).json({ success: true, data: order });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };

    getUserOrders = async (req, res) => {
        try {
            const { page = 1, limit = 10 } = req.query;
            const options = {
                skip: (page - 1) * limit,
                limit: parseInt(limit)
            };

            const orders = await this.orderService.getUserOrders(req.user.id, options);
            res.json({ success: true, data: orders });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    };

    getOrder = async (req, res) => {
        try {
            const order = await this.orderService.getOrderById(req.params.id);
            res.json({ success: true, data: order });
        } catch (error) {
            res.status(404).json({ success: false, error: error.message });
        }
    };

    getAllOrders = async (req, res) => {
        try {
            const { page = 1, limit = 10 } = req.query;
            const options = {
                skip: (page - 1) * limit,
                limit: parseInt(limit)
            };

            const orders = await this.orderService.getAllOrders(options);
            res.json({ success: true, data: orders });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    };

    updateOrderStatus = async (req, res) => {
        try {
            const order = await this.orderService.updateOrderStatus(req.params.id, req.body.status);
            res.json({ success: true, data: order });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };
}

module.exports = OrderController;