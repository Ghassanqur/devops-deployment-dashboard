let deployments = [];

// Add deployment
exports.addDeployment = (req, res) => {
  const { version, status, environment } = req.body;

  const newDeployment = {
    id: deployments.length + 1,
    version,
    status,
    environment,
    time: new Date(),
  };

  deployments.push(newDeployment);

  res.json({ message: "Deployment added", data: newDeployment });
};

// Get all deployments
exports.getDeployments = (req, res) => {
  res.json(deployments);
};

// Update deployment
exports.updateDeployment = (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const deployment = deployments.find(d => d.id === id);

  if (!deployment) {
    return res.status(404).json({ message: "Deployment not found" });
  }

  deployment.status = status;

  res.json({ message: "Status updated", data: deployment });
};
