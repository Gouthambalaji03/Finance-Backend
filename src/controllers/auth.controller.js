const authService = require('../services/auth.service');
const ApiResponse = require('../utils/ApiResponse');

const register = async (req, res, next) => {
  try {
    const { user, token } = await authService.register(req.body);
    ApiResponse.created(res, 'User registered successfully.', { user, token });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req.body);
    ApiResponse.success(res, 'Login successful.', { user, token });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res) => {
  ApiResponse.success(res, 'Current user retrieved.', { user: req.user });
};

module.exports = { register, login, getMe };
