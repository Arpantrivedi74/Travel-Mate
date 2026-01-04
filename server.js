const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const bookingRoutes = require("./routes/booking.routes");

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/auth", authRoutes);      // must be router
app.use("/api/booking", bookingRoutes);

app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
