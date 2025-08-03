const Journal = require('../models/journal.model');

exports.create = async (data) => {
  const journal = new Journal(data);
  return await journal.save();
};

exports.getByUser = async (userId) => {
  return await Journal.find({ userId }).sort({ timestamp: -1 });
};
