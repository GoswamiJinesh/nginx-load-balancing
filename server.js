const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  if (PORT == 3000) {
    setTimeout(() => {
      res.send("Slow Server - Port 3000");
    }, 5000);
  } else {
    res.send("Fast Server - Port 3001");
  }
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});