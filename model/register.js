const mongoose = require("mongoose")
const registerSchema = new mongoose.Schema({
    name:{Type:String,require:true},
    age:{Type:String,require:true},
    email:{Type:String,unique:true,require:true},
})
const register = mongoose.model("registerform",registerSchema)


module.exports = register;

