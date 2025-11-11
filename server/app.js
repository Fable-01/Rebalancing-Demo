// server.js
const express = require('express');
const cors = require('cors');
const { getBalanceAccount  } = require('./cotroller/account');
const { getprice, getpticestaem } = require('./cotroller/getdata');
const { newOrder, getOrders, deleteOrders, newOrderBuy, newOrderSell } = require('./cotroller/actionOrder');





const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());


app.use('/api/balance',getBalanceAccount ); // ใช้งาน route /api/ticker
app.use('/api/ticker',getprice);



app.use('/api/neworder/buy',newOrderBuy);
app.use('/api/neworder/sell',newOrderSell);
app.use('/api/getorder',getOrders);
app.use('/api/deleteorder',deleteOrders);

app.post('/api/form', (req, res) => {
  const formData = req.body
  console.log('📩 ข้อมูลที่ได้รับจาก frontend:', formData)

  // ตัวอย่าง: เก็บลงฐานข้อมูลได้ที่นี่
  // await FormModel.create(formData)

  res.json({ message: 'ได้รับข้อมูลเรียบร้อย', data: formData })
})

// เริ่มเซิร์ฟเวอร์
app.listen(port, () => console.log(` Server running on port ${port}`));
