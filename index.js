const express = require("express");
const app = express();

// Import route files
const doctor = require("./doctor");
const patient = require("./patient");
const staff = require("./staff");
const pharmacy = require("./pharmacy");

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Apollo Hospital API");
});

// Route Middleware
app.use("/doctor", doctor);
app.use("/patient", patient);
app.use("/staff", staff);
app.use("/pharmacy", pharmacy);

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Apollo Hospital Server running on port ${PORT}`);
});