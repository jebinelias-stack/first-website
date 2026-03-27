const express = require('express')
const app = express()
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const cors = require('cors')
const productRouterpage = require('./Router/productRouter.js')
const clientRouterpage = require('./Router/clientRouter.js')

dotenv.config()
app.use(cors())

mongoose.connect(process.env.mongoDBurl).then(()=>{
    console.log("data base connected successfully");
}).catch((err)=>{
    console.log(err.message);
})
app.use(express.json())

app.use('/productapi',productRouterpage)
app.use('/clientapi',clientRouterpage)


app.listen(3000,()=>{
    console.log("port is connected");
})