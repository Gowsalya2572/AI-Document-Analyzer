const authService = require('../services/auth.service');
const { sendResponse } = require('../utils/response');

const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const result = await authService.registerUser({ name, email, password });
        sendResponse(res, 201, true, 'User registered successfully', result);
    } catch (error) {
        next(error);
    }
};

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await authService.loginUser({ email, password });
        sendResponse(res, 200, true, 'Login successful', result);
    } catch (error) {
        next(error);
    }
};

const getMe = async (req, res, next) => {
    try {
        // req.user is set in auth middleware
        const user = await authService.getUserById(req.user.id);
        sendResponse(res, 200, true, 'User data retrieved', { user });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    getMe,
};
