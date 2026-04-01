const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');
const { User } = require('../models');
const ApiError = require('../utils/ApiError');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Access denied. No token provided.');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, jwtSecret);

    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ApiError(401, 'User no longer exists.');
    }
    if (user.status === 'inactive') {
      throw new ApiError(403, 'Account is deactivated. Contact an admin.');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof ApiError) return next(error);
    if (error.name === 'JsonWebTokenError') return next(new ApiError(401, 'Invalid token.'));
    if (error.name === 'TokenExpiredError') return next(new ApiError(401, 'Token has expired.'));
    next(error);
  }
};

module.exports = authenticate;
