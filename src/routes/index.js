const express = require('express');
const router = express.Router();
const journalRoutes = require('./journal.routes');

router.use('/journal', journalRoutes);

module.exports = router;
