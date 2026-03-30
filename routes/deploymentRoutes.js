const express = require("express");
const router = express.Router();

const {
  addDeployment,
  getDeployments,
  updateDeployment
} = require("../controllers/deploymentController");

router.post("/deployments", addDeployment);
router.get("/deployments", getDeployments);
router.put("/deployments/:id", updateDeployment);

module.exports = router;
