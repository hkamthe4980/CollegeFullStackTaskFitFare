// server.js
require('dotenv').config();
const express = require('express');
const session = require("express-session");
const cors = require('cors');
const connectDB = require('./config/db');
const bodyParser = require('body-parser');

connectDB();

const app = express();


app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true,              
}));


app.use(bodyParser.json());


app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, 
    httpOnly: true,
    maxAge: 1000 * 60 * 10 ,
    sameSite: "lax"
  }
}));


app.use((req, res, next) => {
  console.log("Session data:", req.session);
  next();
});


app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
