const express = require("express");
const cors = require('cors')
require('dotenv').config();
const db = require('./config/db')

const app = express();
app.use(express.json());
app.use(cors());
app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});

const authRoutes = require('./routes/authRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

app.use('/user', authRoutes);
app.use('/transaction', transactionRoutes);

module.exports = app;