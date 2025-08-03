const express = require('express');
const app = express();
const http = require('http').createServer(app);
require('dotenv').config(); 
const route = require('./routes');
const { connect } = require('./config/db');

//  Middleware
app.use(express.json());
app.use('/', route);

//  Server + DB Connect
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connect(); //  Connect to MongoDB before starting server
    http.listen(PORT, () => {
      console.log(` Server running at port ${PORT}`);
    });
  } catch (err) {
    console.error(' Failed to start server:', err.message);
  }
})();
