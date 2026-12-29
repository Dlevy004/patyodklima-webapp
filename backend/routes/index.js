const express = require('express');

const authRoutes = require('./authRoutes');
const { authenticate } = require('../middleware/authMiddleware');
const clientRoutes = require('./clientRoutes');
const referenceRoutes = require('./referenceRoutes');
const jobRoutes = require('./jobRoutes');
const companyRoutes = require('./companyRoutes');
const visualDesignRoutes = require('./visualDesignRoutes');
const marketingRoutes = require('./marketingRoutes');
const dashboardRoutes = require('./dashboardRoutes');

const router = express.Router();

// Public routes (login, and the public references). These files protect their own private routes.
router.use(authRoutes);
router.use(referenceRoutes);

// Everything below this line needs a valid token.
router.use(authenticate);
router.use(clientRoutes);
router.use(jobRoutes);
router.use(companyRoutes);
router.use(visualDesignRoutes);
router.use(marketingRoutes);
router.use(dashboardRoutes);

module.exports = router;