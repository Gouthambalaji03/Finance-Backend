const dashboardService = require('../services/dashboard.service');
const ApiResponse = require('../utils/ApiResponse');

const getSummary = async (req, res, next) => {
  try {
    const summary = await dashboardService.getSummary();
    ApiResponse.success(res, 'Dashboard summary retrieved.', { summary });
  } catch (error) {
    next(error);
  }
};

const getCategoryTotals = async (req, res, next) => {
  try {
    const categories = await dashboardService.getCategoryTotals();
    ApiResponse.success(res, 'Category totals retrieved.', { categories });
  } catch (error) {
    next(error);
  }
};

const getMonthlyTrends = async (req, res, next) => {
  try {
    const trends = await dashboardService.getMonthlyTrends();
    ApiResponse.success(res, 'Monthly trends retrieved.', { trends });
  } catch (error) {
    next(error);
  }
};

const getRecentActivity = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const activity = await dashboardService.getRecentActivity(limit);
    ApiResponse.success(res, 'Recent activity retrieved.', { activity });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getCategoryTotals, getMonthlyTrends, getRecentActivity };
