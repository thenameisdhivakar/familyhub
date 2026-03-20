const express = require('express');
const router = express.Router();
const { getExpenses, createExpense } = require('../controllers/expenseControllers');

router.route('/').get(getExpenses).post(createExpense);

module.exports = router;