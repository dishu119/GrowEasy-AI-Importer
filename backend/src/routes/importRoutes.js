const express = require("express");
const multer = require("multer");
const { parseCSV } = require("../services/csvService");
const { mapLead } = require("../services/geminiService");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post("/", upload.single("file"), async (req, res) => {
  console.log("========== NEW REQUEST ==========");
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  console.log("File:", req.file);

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a CSV file.",
      });
    }

    // Parse CSV
    const records = await parseCSV(req.file.buffer);

    // Send each row to Gemini
    const mappedRecords = [];

    for (const record of records) {
      try {
        const mapped = await mapLead(record);
        mappedRecords.push(mapped);
      } catch (err) {
        console.error("========== GEMINI ERROR ==========");
console.error(err);

if (err.response) {
  console.error("Status:", err.response.status);
  console.error("Data:", JSON.stringify(err.response.data, null, 2));
}
      }
    }

    // Return mapped CRM records
    res.json({
      success: true,
      totalRows: records.length,
      imported: mappedRecords.length,
      skipped: records.length - mappedRecords.length,
      records: mappedRecords,
    });
  } catch (err) {
    console.error("ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;