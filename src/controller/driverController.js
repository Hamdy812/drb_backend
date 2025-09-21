const { find } = require('../../../frist-project.node.js/models/doc');
const Driver=require('../model/driver')
const Travel=require('../model/travel')

exports.addDriver=async(req,res)=>{
    try {
        const driver=new Driver(req.body)
        await driver.save();
        res.status(201).json(driver);
    } catch (error) {
       res.status(500).json({error:error.message}) 
    }

}


exports.getDriverbyhistory=async(req,res)=>{
      console.log("Route hit!", req.params.id);

    try {
    const { id } = req.params;
    const driver = await Driver.findOne({ id });
    if (!driver) 
        return res.status(404).json({ error: "Driver not found" });

    const travel = await Travel.find({ driver: driver._id, status: "completed" });
     res.status(201).json(travel);

    } catch (error) {
      res.status(500).json({error:error.message}) 

    }

}
