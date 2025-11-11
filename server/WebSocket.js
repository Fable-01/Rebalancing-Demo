import WebSocket from "ws";

const ws = new WebSocket("wss://wbs.mexc.com/ws");

ws.on("open", () => {
  console.log("✅ Connected to MEXC v3");

  const payload = {
    method: "SUBSCRIPTION",
    params: ["spot@public.deals.v3.api@BTCUSDT"], // ราคาปัจจุบันแบบ public
    id: 1
  };

  ws.send(JSON.stringify(payload));
});

ws.on("message", (msg) => {
  const data = JSON.parse(msg);
  console.log("📩 Raw:", data);
});

ws.on("error", (err) => console.error("❌ WebSocket error:", err));
ws.on("close", () => console.log("🔌 Disconnected"));
