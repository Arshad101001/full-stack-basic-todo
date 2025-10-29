// importing dotenv for env configuration
require('dotenv').config()

// importing cookie parser to parse cookie for front end 
const cookieParser = require('cookie-parser')

// importing required modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todoRoute = require('./routes/todoRoutes');
const userRoute = require('./routes/userRoutes');


const app = express();

// initializing the variable from env file
const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;

// connecting to database
mongoose.connect(MONGO_URL)
    .then(() => console.log("Database connected successfully..."))
    .catch((err) => console.log("Some error occured while connecting to databse..."));



// middlewares
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:false}));

// this is a cors middleware it helps for allowing networks to access the backend server (by default our backend block all request to access it)
app.use(cors({
    origin: process.env.FRONTEND_URL, // this line accepts the request from specific url that tries to access the backend
    credentials: true, // this line is for providing credentials like cookie and responses to frontend
    methods: "GET, POST, PUT, DELETE", // this line allows or ensure that the frontend to can hit these method requests on backend

// this line allows only content-type (whixh can be json or form or anything with header content-type) and Authorization (use to send sensitive parts like token etc) header
    allowedHeaders: ["Content-type", "Authorization"] 
}));

// routes
app.use("/todo", todoRoute);
app.use('/user', userRoute);

// starting the server
app.listen(PORT, () => console.log(`Server connected at port : ${PORT}`))