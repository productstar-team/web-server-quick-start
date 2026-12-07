const fetchApiData = async (urls) => {
  const results = await Promise.all(
    urls.map(async (item) => {
      const response = await fetch(item.url);

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      if (data === null || typeof data !== "object") {
        throw new Error("Invalid API response: expected an object or array");
      }

      return data;
    }),
  );

  const combinedData = {};

  urls.forEach((item, index) => {
    const key = new URL(item.url).hostname;

    combinedData[key] = results[index];
  });

  return combinedData;
};

module.exports = {
  fetchApiData,
};
