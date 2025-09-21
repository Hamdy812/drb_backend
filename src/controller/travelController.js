const Travel = require('../model/travel')
const Driver = require("../model/driver");
exports.addtravel = async (req, res) => {
  try {
    const { startLocation, endLocation, distance, estimatedTime } = req.body;

    // دور على درايفر متاح
    let driver = await Driver.findOne({ availability: true });

    // أنشئ الرحلة
    const newtravel = new Travel({
      startLocation,
      endLocation,
      distance,
      estimatedTime,
      status: driver ? "assigned" : "unassigned",
      driver: driver ? driver._id : null
    });

    await newtravel.save();
    if (driver) {
      driver.availability = false;
      await driver.save();
    }

    res.status(201).json(newtravel);

  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};




exports.getAlltravels=async(req,res)=>{
   try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const total = await Travel.countDocuments();
    const travel = await Travel.find()
      .populate("driver")
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: travel
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



exports.getSchedule=async(req,res)=>{
    try {
    const routes = await Route.find().populate("driver");
    res.json(routes);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }  
};


exports.completetravel=async(req,res)=>{
    try {
    const { id } = req.params;
    const travel = await Travel.findById(id).populate("driver");
    if (!travel) return res.status(404).json({ error: "Route not found" });

    route.status = "completed";
    await travel.save();

    if (travel.driver) {
      const driver = await Driver.findById(travel.driver._id);
      driver.availability = true;
      await driver.save();
    }

    res.status(200).json({ message: "Route completed", travel });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}