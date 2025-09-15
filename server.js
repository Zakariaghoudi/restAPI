const express = require("express");
const userRoute = require('./routes/User')
const ConnectDB = require("./Config/connect_db");
require("dotenv").config({ path: "./Config/.env" }); // load to environment variable
const app = express();

// ------------- running server ----------------
const PORT = process.env.PORT || 5000 ;
app.listen(PORT, ()=> console.log(`server is running in Port ${PORT}`));

// ------- connect to database ---------
ConnectDB();

// ----------use router---------
app.use(express.json())
app.use('/api/users', userRoute);