const express = require('express');
const dotenv = require('dotenv').config();
const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const app = express();

app.use(express.json());
connectDB();
app.use('/',userRoutes);


app.listen(5000,()=>{
    console.log("Server is Running on Port 5000");
})