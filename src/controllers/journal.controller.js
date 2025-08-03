const { JournalService } = require('../services');

exports.create = async (req, res) => {
  try {
    const entry = await JournalService.create(req.body);
    res.status(201).json({ success: true, data: entry });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getByUser = async (req, res) => {
  try {
    const entries = await JournalService.getByUser(req.params.userId);
    if (!entries.length) {
      return res.status(404).json({
        success: false,
        error: 'User ID not found or no journal entries for this user'
      });
    }
    res.status(200).json({ success: true, data: entries });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

