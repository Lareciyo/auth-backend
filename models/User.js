//User database id, passwords, and then some
//Product Schema
const mongoose = require('mongoose');//library package for this 
//Schema is a skeleton frame for a new build

const userSchema = new mongoose.Schema({
    //creating a product
    firstName:{
        type: String       
    },
    lastName:{
        type: String      
    },
    email:{
        type: String, 
       require: true,//will error if mot given
       unique: true//will error if email already exists
    },
    username:{
        type: String,
        unique: true
    }, 
    password:{
        type: String
    }
})

module.exports = mongoose.model('user', userSchema)