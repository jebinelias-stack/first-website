const { signupData, singleData, updateSingleData, deleteData , loginInfo, sample  } = require('../controller/clientController')
const { verifyToken } = require('../token/tokenVerify')

const router = require('express').Router()

router.post('/signupData',signupData)

router.get('/getSingleData/:id',verifyToken,singleData)

router.put('/updateSingleData/:id',verifyToken,updateSingleData)

router.delete('/deleteData/:id',deleteData)

router.post('/loginData', loginInfo)

router.post('/getQueryData', sample)


module.exports = router