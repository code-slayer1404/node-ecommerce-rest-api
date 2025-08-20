// src/repositories/ProductRepository.js
const BaseRepository = require('./BaseRepository');
const Product = require('../models/Product');

class ProductRepository extends BaseRepository {
    constructor() {
        super(Product);
    }

    async findByCategory(category, options = {}) {
        return await this.find({ category, isActive: true }, options);
    }

    async searchProducts(query, options = {}) {
        const filter = {
            isActive: true,
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } },
                { category: { $regex: query, $options: 'i' } }
            ]
        };
        return await this.find(filter, options);
    }

    async updateStock(productId, quantity) {
        return await this.model.findByIdAndUpdate(
            productId,
            { $inc: { stock: -quantity } },
            { new: true }
        );
    }
}

module.exports = ProductRepository;