const mongoose = require('mongoose');
const { RECORD_TYPES, CATEGORIES } = require('../utils/constants');

const financialRecordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    type: {
      type: String,
      required: [true, 'Type is required'],
      enum: Object.values(RECORD_TYPES),
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: CATEGORIES,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Exclude soft-deleted records from all find queries by default
financialRecordSchema.pre(/^find/, function () {
  if (this.getFilter().includeDeleted !== true) {
    this.where({ isDeleted: false });
  }
});

financialRecordSchema.index({ type: 1, category: 1, date: -1 });
financialRecordSchema.index({ createdBy: 1 });
financialRecordSchema.index({ notes: 'text' });

module.exports = mongoose.model('FinancialRecord', financialRecordSchema);
