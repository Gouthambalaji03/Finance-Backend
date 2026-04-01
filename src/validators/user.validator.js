const Joi = require('joi');
const { ROLES, USER_STATUS } = require('../utils/constants');

const registerSchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().trim().max(100),
  email: Joi.string().email(),
}).min(1);

const assignRoleSchema = Joi.object({
  role: Joi.string()
    .valid(...Object.values(ROLES))
    .required(),
});

const updateStatusSchema = Joi.object({
  status: Joi.string()
    .valid(...Object.values(USER_STATUS))
    .required(),
});

const createUserSchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required(),
  role: Joi.string()
    .valid(...Object.values(ROLES))
    .default(ROLES.VIEWER),
  status: Joi.string()
    .valid(...Object.values(USER_STATUS))
    .default(USER_STATUS.ACTIVE),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateUserSchema,
  assignRoleSchema,
  updateStatusSchema,
  createUserSchema,
};
