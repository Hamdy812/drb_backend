const mongoose = require('mongoose')
const { type } = require('os')
const driverschema = new mongoose.Schema({

   id: { 
    type: String, 
    required: true, 
    unique: true 
    },

  name: {
     type: String,
      required: true
     },

  licenseType: { 
    type: String,
     required: true
     },

  availability: { 
    type: Boolean,
     default: true
     }

});

module.exports = mongoose.model("Driver", driverschema);
