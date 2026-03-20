const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- MONGODB CONNECTION ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

// --- MODELS ---
const ExpenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  paidBy: String,
  date: String,
  icon: String
}, { timestamps: true });

const SettingsSchema = new mongoose.Schema({
  _id: { type: String, default: 'global_settings' },
  monthlyIncome: { type: Number, default: 50000 },
  startingBalance: { type: Number, default: 15000 }
});

const Expense = mongoose.model('Expense', ExpenseSchema);
const Settings = mongoose.model('Settings', SettingsSchema);

// --- ROUTES: EXPENSES ---
app.get('/api/expenses', async (req, res) => {
  const expenses = await Expense.find().sort({ createdAt: -1 });
  res.json(expenses);
});

app.post('/api/expenses', async (req, res) => {
  const newExpense = new Expense(req.body);
  await newExpense.save();
  res.status(201).json(newExpense);
});

app.delete('/api/expenses/:id', async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// --- ROUTES: SETTINGS ---
app.get('/api/settings', async (req, res) => {
  let settings = await Settings.findById('global_settings');
  if (!settings) settings = await Settings.create({ _id: 'global_settings' });
  res.json(settings);
});

app.post('/api/settings', async (req, res) => {
  const settings = await Settings.findByIdAndUpdate(
    'global_settings', 
    req.body, 
    { new: true, upsert: true }
  );
  res.json(settings);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));