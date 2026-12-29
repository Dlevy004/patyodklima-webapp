const express = require('express');

const dashboardController = require('../controllers/dashboardController');

const router = express.Router();

router.get('/dashboard/overview', dashboardController.getOverview);
router.get('/dashboard/monthly-revenue', dashboardController.getMonthlyRevenue);
router.get('/dashboard/revenue-by-category', dashboardController.getRevenueByCategory);
router.get('/dashboard/top-ac-units', dashboardController.getTopAcUnits);
router.get('/dashboard/top-cities', dashboardController.getTopCities);
router.get('/dashboard/recent-activity', dashboardController.getRecentActivity);
router.get('/dashboard/jobs-status', dashboardController.getJobsStatus);

module.exports = router;