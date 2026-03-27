const mongoose = require('mongoose')

const userData = new mongoose.Schema({
    productname:{type:String,required:true},
    productmodelnumber:{type:Number,required:true,unique:true},
    productprice:{type:Number,required:true},
    productcolour:{type:String,required:true}

})


module.exports = mongoose.model('user',userData)