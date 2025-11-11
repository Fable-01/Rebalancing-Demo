const { default: axios } = require("axios");
require("dotenv").config();



exports.getprice = async (req, res) => {
  try {
    const baseUrl = "https://api.mexc.com";
    const endpoint = `/api/v3/ticker/24hr?symbol=${process.env.FIRST}`;
    const price = await axios.get(`${baseUrl}${endpoint}`);

    res.json(price.data)
  } catch (error) {
    res.json({ error: error.response?.data });
  }
};





