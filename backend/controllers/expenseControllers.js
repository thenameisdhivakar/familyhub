const Expense = require('../models/Expense'); // Explicitly point to the file

// Get all expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create an expense
const createExpense = async (req, res) => {
  try {
    console.log("Data received from Frontend:", req.body); // Add this line
    const newExpense = await Expense.create(req.body);
    console.log("Saved to MongoDB:", newExpense); // Add this line
    res.status(201).json(newExpense);
  } catch (error) {
    console.error("Save Error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getExpenses, createExpense };