const express = require("express");
const cors = require("cors");
const app = express();

// Enable CORS for all routes
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files from public directory
app.use(express.static("public"));

// API endpoint for request header parser
app.get("/api/whoami", (req, res) => {
  res.json({
    ipaddress: req.ip || req.connection.remoteAddress,
    language: req.headers["accept-language"],
    software: req.headers["user-agent"],
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
