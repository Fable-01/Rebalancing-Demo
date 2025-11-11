const { default: axios } = require("axios");
const crypto = require("crypto");
require("dotenv").config();

exports.getBalanceAccount = async (req, res) => {
  try {
    const API_KEY = process.env.API_KEY;
    const SECRET = process.env.SECRET;
    const baseUrl = "https://api.mexc.com";
    const endpoint = "/api/v3/account";
    const timestamp = Date.now();
    const recvWindow = 50000; // 



    const queryString = `timestamp=${timestamp}&recvWindow=${recvWindow}`;

    const signature = crypto
      .createHmac("sha256", SECRET)
      .update(queryString)
      .digest("hex");

    const url = `${baseUrl}${endpoint}?${queryString}&signature=${signature}`;

    const result = await axios.get(url, {
      headers: { "X-MEXC-APIKEY": API_KEY },
    });

    res.json(result.data);
  } catch (error) {
    console.error("MEXC error:", error.response?.data || error.message);
    res
      .status(500)
      .json({ error: error.response?.data || "Failed to fetch balance" });
  }
};
