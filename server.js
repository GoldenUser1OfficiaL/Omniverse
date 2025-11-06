import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/proxy", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send("Missing ?url=");
  try {
    const r = await fetch(url);
    const text = await r.text();
    res.set("X-Transport", "Epoxy");
    res.send(text);
  } catch (e) {
    res.status(500).send("Proxy failed: " + e.message);
  }
});

app.get("/", (req, res) => res.send("✅ Ultraviolet Proxy (Epoxy) running"));

app.listen(8080, () => console.log("Server running on port 8080"));
