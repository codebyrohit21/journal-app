const mongoose = require('mongoose');

const JournalSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  mood: { type: String, required: true },
  text: { type: String, required: true },
  timestamp: { type: Date, required: true },
}, {
  timestamps: true
});

module.exports = mongoose.model('Journal', JournalSchema);
