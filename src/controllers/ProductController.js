// src/controllers/ProductController.js
const ProductService = require('../services/ProductService');
const { validationResult } = require('express-validator');

class ProductController {
    constructor() {
        this.productService = new ProductService();
    }

    createProduct = async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const product = await this.productService.createProduct(req.body);
            res.status(201).json({ success: true, data: product });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };

    getProduct = async (req, res) => {
        try {
            const product = await this.productService.getProductById(req.params.id);
            res.json({ success: true, data: product });
        } catch (error) {
            res.status(404).json({ success: false, error: error.message });
        }
    };

    getAllProducts = async (req, res) => {
        try {
            const { page = 1, limit = 10, category, search } = req.query;
            const options = {
                skip: (page - 1) * limit,
                limit: parseInt(limit),
                populate: []
            };

            let products;
            if (category) {
                products = await this.productService.getProductsByCategory(category, options);
            } else if (search) {
                products = await this.productService.searchProducts(search, options);
            } else {
                products = await this.productService.getAllProducts(options);
            }

            res.json({ success: true, data: products });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    };

    updateProduct = async (req, res) => {
        try {
            const product = await this.productService.updateProduct(req.params.id, req.body);
            res.json({ success: true, data: product });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };

    deleteProduct = async (req, res) => {
        try {
            await this.productService.deleteProduct(req.params.id);
            res.json({ success: true, message: 'Product deleted successfully' });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };
}

module.exports = ProductController;