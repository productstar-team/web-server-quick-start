const { randomUUID } = require("crypto");
const { fetchApiData } = require("../services/apiService");

let urls = [];
let cachedData = null;
let cacheTime = null;
const CACHE_DURATION = 60 * 1000;

const getUrls = (req, res) => {
  res.status(200).json(urls);
};

const createUrl = (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      message: "URL is required",
    });
  }

  const newUrl = {
    id: randomUUID(),
    url,
  };

  urls.push(newUrl);
  cachedData = null;
  cacheTime = null;

  res.status(201).json(newUrl);
};

const updateUrl = (req, res) => {
  const { id } = req.params;
  const { url } = req.body;

  const foundUrl = urls.find((item) => item.id === id);

  if (!foundUrl) {
    return res.status(404).json({
      message: "URL not found",
    });
  }

  if (!url) {
    return res.status(400).json({
      message: "URL is required",
    });
  }

  foundUrl.url = url;
  cachedData = null;
  cacheTime = null;

  res.status(200).json(foundUrl);
};

const deleteUrl = (req, res) => {
  const { id } = req.params;

  const urlIndex = urls.findIndex((item) => item.id === id);

  if (urlIndex === -1) {
    return res.status(404).json({
      message: "URL not found",
    });
  }

  urls.splice(urlIndex, 1);
  cachedData = null;
  cacheTime = null;

  res.status(200).json({
    message: "URL deleted successfully",
  });
};

const getCombinedData = async (req, res) => {
  if (urls.length === 0) {
    return res.status(400).json({
      message: "No URLs provided",
    });
  }

  if (cachedData && Date.now() - cacheTime < CACHE_DURATION) {
    return res.status(200).json(cachedData);
  }

  try {
    const combinedData = await fetchApiData(urls);

    cachedData = combinedData;
    cacheTime = Date.now();

    res.status(200).json(combinedData);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch data from APIs",
      error: error.message,
    });
  }
};

module.exports = {
  getUrls,
  createUrl,
  updateUrl,
  deleteUrl,
  getCombinedData,
};
