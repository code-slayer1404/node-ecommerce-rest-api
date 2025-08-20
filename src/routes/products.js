// src/routes/products.js
const express = require('express');
const ProductController = require('../controllers/ProductController');
const { validateProduct } = require('../middleware/validation');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
const productController = new ProductController();

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProduct);

// Admin routes
router.post('/', protect, authorize('admin'), validateProduct, productController.createProduct);
router.put('/:id', protect, authorize('admin'), validateProduct, productController.updateProduct);
router.delete('/:id', protect, authorize('admin'), productController.deleteProduct);

module.exports = router;