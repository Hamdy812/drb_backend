const express=require('express')
const condrive=require('../controller/driverController.js')
const route=express.Router()

route.post('/',condrive.addDriver)
route.get('/:id/history',condrive.getDriverbyhistory)

module.exports=route