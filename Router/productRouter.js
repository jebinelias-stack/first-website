const router = require('express').Router()
const { uploadDataInDatabase, getDataInDatabase } = require('../controller/productController.js')
const user = require('../Model/productSchema.js')


router.post('/uploadData',uploadDataInDatabase)

router.get('/getData',getDataInDatabase)



module.exports = router