const express = require("express");
const router = express.Router();

const {
  getUrls,
  createUrl,
  updateUrl,
  deleteUrl,
  getCombinedData,
} = require("../controllers/urlController");

router.get("/", getUrls);
router.post("/", createUrl);
router.put("/:id", updateUrl);
router.delete("/:id", deleteUrl);
router.get("/combined", getCombinedData);

module.exports = router;
