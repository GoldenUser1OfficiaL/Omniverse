import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

// Epoxy-style proxy endpoint
app.get("/proxy", async (req, res) => {
  const target = req.query.url;
  if (!target) return res.status(400).send("Missing ?url=");
  try {
    const response = await fetch(target);
    const text = await response.text();
    res.set("X-Transport", "Epoxy");
    res.send(text);
  } catch (err) {
    res.status(500).send("Proxy failed: " + err.message);
  }
});

app.get("/", (req, res) => res.send("✅ OmniVerse Proxy (Ultraviolet + Epoxy) is running!"));

app.listen(8080, () => console.log("OmniVerse Proxy server running on port 8080"));
