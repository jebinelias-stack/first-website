const client =require('../Model/clientSchema')
const argon = require('argon2')
const jwt = require('jsonwebtoken')
require('dotenv').config()



async function signupData(req,res){
     try{
        req.body.password = await argon.hash(req.body.password)
                await client.create(req.body)
                return res.status(200).json(true)
            }catch(err){
                return res.status(500).json(err)
            }
}

async function singleData(req,res) {
    try{
        let dataBaseData = await client.findById(req.params.id)
        return res.status(200).json({ClientDetails:dataBaseData})
    }catch(err){
        return res.status(500).json(err)
    }
}
async function updateSingleData(req,res) {
    try{
        let dataBaseData = await client.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true})
        return res.status(200).json(true)
    }catch(err){
        return res.status(500).json(err)
    }
}
async function deleteData(req,res) {
    try{
        let dataBaseData = await client.findByIdAndDelete(req.params.id)
        return res.status(200).json(true)
    }catch(err){
        return res.status(500).json(err)
    }
}

async function loginInfo(req,res){
      try{
        console.log('>>>>>>>>>>>>>>>>>',req.body);
        
        let dataBaseData = await client.findOne({email:req.body.email})
        if(!dataBaseData){
            return res.status(401).json("email not found")
        }
        console.log(">>>>>>>>",dataBaseData);
        
        if(await argon.verify(dataBaseData.password,req.body.password)){
            let token = await jwt.sign({id:dataBaseData._id},process.env.secKey,{expiresIn:'1d'})
            return res.status(200).json({message:"Login success",token,userId:dataBaseData._id})
        }else{
            return res.status(401).json("Incorrect Password")
        }}catch(err){
            console.log("Full Error",err);
            
        return res.status(500).json(err.message)
    }
}


async function sample (req,res) {
    try{
     console.log(req.query.hello);
     
     let a = await user.findOne({email:req.query.hello})
     return res.status(200).json(a)
    }catch(err){

    }
}

module.exports = {signupData,singleData,updateSingleData,deleteData,loginInfo,sample}