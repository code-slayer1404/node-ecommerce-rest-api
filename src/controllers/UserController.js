// src/controllers/UserController.js
const UserService = require('../services/UserService');
const { validationResult } = require('express-validator');

class UserController {
    constructor() {
        this.userService = new UserService();
    }

    register = async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { user, token } = await this.userService.register(req.body);
            res.status(201).json({
                success: true,
                data: { user: this._formatUser(user), token }
            });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };

    login = async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }

            const { email, password } = req.body;
            const { user, token } = await this.userService.login(email, password);

            res.json({
                success: true,
                data: { user: this._formatUser(user), token }
            });
        } catch (error) {
            res.status(401).json({ success: false, error: error.message });
        }
    };

    getProfile = async (req, res) => {
        try {
            const user = await this.userService.getProfile(req.user.id);
            res.json({
                success: true,
                data: { user: this._formatUser(user) }
            });
        } catch (error) {
            res.status(404).json({ success: false, error: error.message });
        }
    };

    updateProfile = async (req, res) => {
        try {
            const user = await this.userService.updateProfile(req.user.id, req.body);
            res.json({
                success: true,
                data: { user: this._formatUser(user) }
            });
        } catch (error) {
            res.status(400).json({ success: false, error: error.message });
        }
    };

    getAllUsers = async (req, res) => {
        try {
            const { page = 1, limit = 10 } = req.query;
            const options = {
                skip: (page - 1) * limit,
                limit: parseInt(limit)
            };

            const users = await this.userService.getAllUsers(options);
            res.json({ success: true, data: users });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    };

    _formatUser(user) {
        const userObj = user.toObject();
        delete userObj.password;
        return userObj;
    }
}

module.exports = UserController;