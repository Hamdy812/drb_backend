const express = require("express");
const router = express.Router();
const travelController = require("../controller/travelController");

router.post("/", travelController.addtravel);
router.get("/", travelController.getAlltravels);
router.get("/schedule", travelController.getSchedule);
router.patch("/:id/complete", travelController.completetravel);

module.exports = router;
