// src/services/UserService.js
const UserRepository = require('../repositories/UserRepository');
const { generateToken } = require('../utils/jwt');

class UserService {
    constructor() {
        this.userRepository = new UserRepository();
    }

    async register(userData) {
        const existingUser = await this.userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('User already exists with this email');
        }

        const user = await this.userRepository.create(userData);
        const token = generateToken({ id: user._id, email: user.email });

        return { user, token };
    }

    async login(email, password) {
        const user = await this.userRepository.findByEmail(email);
        if (!user || !(await user.comparePassword(password))) {
            throw new Error('Invalid email or password');
        }

        if (!user.isActive) {
            throw new Error('Account is deactivated');
        }

        const token = generateToken({ id: user._id, email: user.email });
        return { user, token };
    }

    async getProfile(userId) {
        return await this.userRepository.findById(userId);
    }

    async updateProfile(userId, updateData) {
        return await this.userRepository.update(userId, updateData);
    }

    async getAllUsers(options = {}) {
        return await this.userRepository.find({}, options);
    }
}

module.exports = UserService;