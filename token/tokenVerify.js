const { verify } = require('argon2');
const { config } = require('dotenv');
const jwt = require('jsonwebtoken')
require('dotenv').config()
async function verifyToken(req,res,next){
    let token = req.headers.token
    console.log("Verify token.............",req.headers.token);
    if(token){
        await jwt.verify(token,process.env.seckey,(err,data)=>{
            if(err)return res.status(401).json('Invalid token')
                if(req.params.id !=data.id){
                    return res.status(401).json("doesnt match user and token" )
                }
                  next()
        })
  
    }else{
        return res.status(400).json('token not found')
    }
    
    
}

module.exports = {verifyToken}

 