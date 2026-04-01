const router = require('express').Router();
const dashboardController = require('../controllers/dashboard.controller');
const authenticate = require('../middlewares/auth');
const authorize = require('../middlewares/rbac');
const { ROLES } = require('../utils/constants');

router.use(authenticate);

// Viewers can see summary, analysts and admins can see everything
router.get('/summary', authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), dashboardController.getSummary);
router.get('/categories', authorize(ROLES.ADMIN, ROLES.ANALYST), dashboardController.getCategoryTotals);
router.get('/trends', authorize(ROLES.ADMIN, ROLES.ANALYST), dashboardController.getMonthlyTrends);
router.get('/recent', authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), dashboardController.getRecentActivity);

module.exports = router;
