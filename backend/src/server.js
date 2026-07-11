require("dotenv").config();

const express = require("express");
const cors = require("cors");
const importRoutes = require("./routes/importRoutes");

const app = express();

const PORT = process.env.PORT || 4000;

app.use(cors());

app.use(express.json());

app.use("/api/import", importRoutes);

app.get("/", (req, res) => {
  res.send("🚀 GrowEasy AI Importer Backend Running");
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});