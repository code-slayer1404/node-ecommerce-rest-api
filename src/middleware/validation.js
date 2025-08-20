// src/middleware/validation.js
const { body } = require('express-validator');

const validateRegistration = [
    body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

const validateLogin = [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').exists().withMessage('Password is required')
];

const validateProduct = [
    body('name').trim().isLength({ min: 2 }).withMessage('Product name is required'),
    body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer')
];

const validateOrder = [
    body('items').isArray({ min: 1 }).withMessage('Order must have at least one item'),
    body('items.*.product').isMongoId().withMessage('Invalid product ID'),
    body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
    body('shippingAddress').isObject().withMessage('Shipping address is required'),
    body('paymentMethod').isIn(['credit_card', 'paypal', 'stripe']).withMessage('Invalid payment method')
];

module.exports = {
    validateRegistration,
    validateLogin,
    validateProduct,
    validateOrder
};