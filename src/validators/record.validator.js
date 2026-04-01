const Joi = require('joi');
const { RECORD_TYPES, CATEGORIES } = require('../utils/constants');

const createRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2).required(),
  type: Joi.string()
    .valid(...Object.values(RECORD_TYPES))
    .required(),
  category: Joi.string()
    .valid(...CATEGORIES)
    .required(),
  date: Joi.date().iso().default(Date.now),
  notes: Joi.string().trim().max(500).allow(''),
});

const updateRecordSchema = Joi.object({
  amount: Joi.number().positive().precision(2),
  type: Joi.string().valid(...Object.values(RECORD_TYPES)),
  category: Joi.string().valid(...CATEGORIES),
  date: Joi.date().iso(),
  notes: Joi.string().trim().max(500).allow(''),
}).min(1);

module.exports = { createRecordSchema, updateRecordSchema };
