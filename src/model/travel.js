const mongoose = require('mongoose')
const { type } = require('os')
const travelschema = new mongoose.Schema({

 startLocation: { 
    type: String,
     required: true 
    },

  endLocation: {
     type: String,
      required: true 
    },

  distance: {
     type: Number,
      required: true
     },

  estimatedTime: {
     type: String,
      required: true
     },

  status: { 
    type: String,
     enum: ["assigned", "unassigned", "completed"],
      default: "unassigned" 
    },

  driver: { 
    type: mongoose.Schema.Types.ObjectId,
     ref: "Driver", 
     default: null 
    }

}, { timestamps: true });

module.exports = mongoose.model("Travel", travelschema);
