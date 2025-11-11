const { default: axios } = require("axios");
const crypto = require("crypto");
require("dotenv").config();

const API_KEY = process.env.API_KEY;
const SECRET = process.env.SECRET;
const baseUrl = "https://api.mexc.com";

exports.newOrderBuy = async (req, res) => {
  try {
    const from = req.body

  
    
    const price = from.bidprice
    const dff = from.deffprice1
    const money =  Number(process.env.MONEY) 
      const  dff1 =(dff-money);
       const money1 = Math.abs(dff1)
        
    const quantity = money1/price
    console.log(quantity);

    const endpoint = "/api/v3/order";
    const timestamp = Date.now();
    
    const params = {
     symbol: process.env.FIRST,
      side: "BUY",
      type: "LIMIT",
      quantity: quantity,
      price: price,
      recvWindow: 5000,
      timestamp,
    };

    // สร้าง query string
    const queryString = new URLSearchParams(params).toString();

    // เซ็น
    const signature = crypto
      .createHmac("sha256", SECRET)
      .update(queryString)
      .digest("hex");

    // สร้าง URL พร้อม query string + signature
    const url = `${baseUrl}${endpoint}?${queryString}&signature=${signature}`;

    // ✅ ใช้ fetch — MEXC ชอบแบบนี้มากที่สุด
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-MEXC-APIKEY": API_KEY,
      },
    });

    const data = await response.json();
    console.log(" Response:", data);
    res.json(data);
  } catch (error) {
    console.error(" Error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.newOrderSell = async (req, res) => {
  try {
    const endpoint = "/api/v3/order";
    const timestamp = Date.now();

    const form = req.body

    console.log(form);
    
    const price = form.askprice
    const dff = form.deffprice1
    const money =  Number(process.env.MONEY) 
    const money1 =  dff-money
        
       
    
    const quantity = money1/price

 console.log(quantity);

    const params = {
      symbol: process.env.FIRST,
      side: "SELL",
      type: "LIMIT",
      quantity: quantity,
      price: price,
      recvWindow: 5000,
      timestamp,
    };

    // สร้าง query string
    const queryString = new URLSearchParams(params).toString();

    // เซ็น
    const signature = crypto
      .createHmac("sha256", SECRET)
      .update(queryString)
      .digest("hex");

    // สร้าง URL พร้อม query string + signature
    const url = `${baseUrl}${endpoint}?${queryString}&signature=${signature}`;

    // ✅ ใช้ fetch — MEXC ชอบแบบนี้มากที่สุด
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "X-MEXC-APIKEY": API_KEY,
      },
    });

    const data = await response.json();
    console.log(" Response:", data);
    res.json(data);
  } catch (error) {
    console.error(" Error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const endpoint = "/api/v3/openOrders";
    const timestamp = Date.now();

    const params = {
      symbol: "XRPUSDT",
      recvWindow: 5000,
      timestamp,
    };

    const queryString = new URLSearchParams(params).toString();

    const signature = crypto
      .createHmac("sha256", SECRET)
      .update(queryString)
      .digest("hex");

    const url = `${baseUrl}${endpoint}?${queryString}&signature=${signature}`;
console.log(url);


    const result = await axios.get(url, {
      headers: {
        "X-MEXC-APIKEY": API_KEY,
      },
    });

    

    res.json({'Respornt': result.data })

  } catch (error) {
    console.error(" Error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.deleteOrders = async (req, res) => {
  try {
    const endpoint = "/api/v3/openOrders";
    const timestamp = Date.now();

    const params = {
      symbol: "XRPUSDT",
      recvWindow: 5000,
      timestamp,
    };

    const queryString = new URLSearchParams(params).toString();

    const signature = crypto
      .createHmac("sha256", SECRET)
      .update(queryString)
      .digest("hex");

    const url = `${baseUrl}${endpoint}?${queryString}&signature=${signature}`;
console.log(url);


    const result = await axios.delete(url, {
      headers: {
        "X-MEXC-APIKEY": API_KEY,
      },
    });

    

    res.json({'Respornt': result.data })

  } catch (error) {
    console.error(" Error:", error);
    res.status(500).json({ error: error.message });
  }
};

