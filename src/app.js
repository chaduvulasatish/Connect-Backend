const express = require("express");
const app = express();

app.use("/test", (req, res) => {
  res.send("This is a test endpoint");
});

app.listen(7777, () => {
  console.log("server is successfully listening on port 7777");
});
