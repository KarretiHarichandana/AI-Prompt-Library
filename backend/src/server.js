const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running");
});

// ✅ 👉 ADD YOUR LINE HERE
app.use("/api/prompts", require("./routes/promptRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});





