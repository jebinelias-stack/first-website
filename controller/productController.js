const user = require('../Model/productSchema.js')


async function uploadDataInDatabase(req,res){
    try{
            await user.create(req.body)
            return res.status(200).json({message:"successfully"})
        }catch(err){
            return res.status(500).json(err)
        }
}
async function getDataInDatabase(req,res){
    try{
            let a=await user.find()
            return res.status(200).json(a)
        }catch(err){
            return res.status(500).json(err)
        }
}

module.exports = {uploadDataInDatabase,getDataInDatabase}