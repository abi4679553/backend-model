require("dotenv").config();
const express = require("express");
const app = express();
const listen = require("./config/listen")
const database= require("./config/database");
const mongoose = require("mongoose")
const registerrouter = require("./routers/registerrouter")




let result = " "
for (let i = 1; i <= 5; i++) {
    result = result + "**";
    console.log(result)
}



app.use(express.json)

listen(app);

database(mongoose) init


app.use(registerrouter)