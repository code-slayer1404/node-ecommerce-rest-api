// src/repositories/OrderRepository.js
const BaseRepository = require('./BaseRepository');
const Order = require('../models/Order');

class OrderRepository extends BaseRepository {
    constructor() {
        super(Order);
    }

    async findByUser(userId, options = {}) {
        return await this.find({ user: userId }, { ...options, populate: ['items.product'] });
    }

    async updateOrderStatus(orderId, status) {
        return await this.update(orderId, { orderStatus: status });
    }

    async updatePaymentStatus(orderId, status) {
        return await this.update(orderId, { paymentStatus: status });
    }
}

module.exports = OrderRepository;