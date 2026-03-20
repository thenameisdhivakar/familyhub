const mongoose = require('mongoose');

const expenseSchema = mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  paidBy: { type: String, required: true },
  date: { type: String, required: true }, 
  icon: { type: String, default: '💸' },
  color: { type: String, default: 'bg-slate-500/10 text-slate-400' }
}, {
  timestamps: true 
});

module.exports = mongoose.model('Expense', expenseSchema);