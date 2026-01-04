const db = require("../db");

exports.createBooking = (req, res) => {
  const { user_id, destination, travel_date, persons } = req.body;

  db.query(
    "INSERT INTO bookings (user_id, destination, travel_date, persons) VALUES (?,?,?,?)",
    [user_id, destination, travel_date, persons],
    () => res.json({ message: "Booking stored successfully" })
  );
};
