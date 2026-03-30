const express = require("express");

const app = express();
app.use(express.json());

// Import routes
const deploymentRoutes = require("./routes/deploymentRoutes");

// Use routes
app.use("/", deploymentRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("DevOps Deployment Dashboard API is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
