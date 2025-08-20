// src/services/OrderService.js
const OrderRepository = require('../repositories/OrderRepository');
const ProductService = require('./ProductService');

class OrderService {
    constructor() {
        this.orderRepository = new OrderRepository();
        this.productService = new ProductService();
    }

    async createOrder(userId, orderData) {
        const { items, shippingAddress, paymentMethod } = orderData;

        let totalAmount = 0;
        const orderItems = [];

        // Validate products and calculate total
        for (const item of items) {
            const product = await this.productService.getProductById(item.product);

            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for product: ${product.name}`);
            }

            const itemTotal = product.price * item.quantity;
            totalAmount += itemTotal;

            orderItems.push({
                product: item.product,
                quantity: item.quantity,
                price: product.price
            });

            // Update product stock
            await this.productService.updateStock(item.product, item.quantity);
        }

        const order = await this.orderRepository.create({
            user: userId,
            items: orderItems,
            totalAmount,
            shippingAddress,
            paymentMethod
        });

        return await this.orderRepository.findById(order._id);
    }

    async getUserOrders(userId, options = {}) {
        return await this.orderRepository.findByUser(userId, options);
    }

    async getOrderById(orderId) {
        return await this.orderRepository.findById(orderId);
    }

    async updateOrderStatus(orderId, status) {
        return await this.orderRepository.updateOrderStatus(orderId, status);
    }

    async updatePaymentStatus(orderId, status) {
        return await this.orderRepository.updatePaymentStatus(orderId, status);
    }

    async getAllOrders(options = {}) {
        return await this.orderRepository.find({}, { ...options, populate: ['user', 'items.product'] });
    }
}

module.exports = OrderService;