const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Node.js app deployed successfully on Render 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
