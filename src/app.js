const express=require('express')
const app = express()
const driverRoutes = require("./routes/driverRoutes");
const travelRoutes = require("./routes/travelRoutes");
const connectDB = require("./db/db");
require("dotenv").config();
const PORT = process.env.PORT || 3000;
const morgan = require('morgan');
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: { error: "Too many requests, please try again later." }
});

//middleware
app.use(express.json());
app.use(express.static('public'));
app.use(morgan('dev'));
app.use(helmet());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true, 
}));
app.use(limiter);

// Routes
app.use("/drivers", driverRoutes);
app.use("/travels", travelRoutes);

// DB + Server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port : ${PORT}`));
});