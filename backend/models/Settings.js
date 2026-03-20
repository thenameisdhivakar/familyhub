const mongoose = require('mongoose');
const settingsSchema = new mongoose.Schema({
  monthlyIncome: Number,
  startingBalance: Number
});
module.exports = mongoose.model('Settings', settingsSchema);