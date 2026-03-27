const mongoose = require('mongoose')


const clientData = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,requiredL:true,unique:true},
    mobile:{type:Number,requiredL:true,unique:true},
    age:{type:Number,requiredL:true}
})

module.exports = mongoose.model('client',clientData)