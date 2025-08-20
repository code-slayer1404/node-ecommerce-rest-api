// src/services/ProductService.js
const ProductRepository = require('../repositories/ProductRepository');

class ProductService {
    constructor() {
        this.productRepository = new ProductRepository();
    }

    async createProduct(productData) {
        return await this.productRepository.create(productData);
    }

    async getProductById(productId) {
        const product = await this.productRepository.findById(productId);
        if (!product || !product.isActive) {
            throw new Error('Product not found');
        }
        return product;
    }

    async getAllProducts(options = {}) {
        return await this.productRepository.find({ isActive: true }, options);
    }

    async getProductsByCategory(category, options = {}) {
        return await this.productRepository.findByCategory(category, options);
    }

    async searchProducts(query, options = {}) {
        return await this.productRepository.searchProducts(query, options);
    }

    async updateProduct(productId, updateData) {
        return await this.productRepository.update(productId, updateData);
    }

    async deleteProduct(productId) {
        return await this.productRepository.update(productId, { isActive: false });
    }

    async updateStock(productId, quantity) {
        return await this.productRepository.updateStock(productId, quantity);
    }
}

module.exports = ProductService;