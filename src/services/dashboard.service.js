const { FinancialRecord } = require('../models');

const notDeleted = { $match: { isDeleted: { $ne: true } } };

const getSummary = async () => {
  const [result] = await FinancialRecord.aggregate([
    notDeleted,
    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
        },
        totalExpenses: {
          $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
        },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        totalIncome: 1,
        totalExpenses: 1,
        netBalance: { $subtract: ['$totalIncome', '$totalExpenses'] },
        count: 1,
      },
    },
  ]);

  return result || { totalIncome: 0, totalExpenses: 0, netBalance: 0, count: 0 };
};

const getCategoryTotals = async () => {
  return FinancialRecord.aggregate([
    notDeleted,
    {
      $group: {
        _id: { category: '$category', type: '$type' },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $sort: { total: -1 },
    },
    {
      $project: {
        _id: 0,
        category: '$_id.category',
        type: '$_id.type',
        total: 1,
        count: 1,
      },
    },
  ]);
};

const getMonthlyTrends = async () => {
  return FinancialRecord.aggregate([
    notDeleted,
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $sort: { '_id.year': -1, '_id.month': -1 },
    },
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        type: '$_id.type',
        total: 1,
        count: 1,
      },
    },
  ]);
};

const getRecentActivity = async (limit = 10) => {
  return FinancialRecord.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('createdBy', 'name email');
};

module.exports = { getSummary, getCategoryTotals, getMonthlyTrends, getRecentActivity };
