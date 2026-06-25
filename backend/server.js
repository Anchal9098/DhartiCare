import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

import fetch from "node-fetch";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

// ✅ LOAD ENV
dotenv.config();

// ✅ INIT APP
const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ AI ROUTE
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.json({ reply: "Please enter a message 🌿" });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an eco-friendly assistant helping users live sustainably."
          },
          {
            role: "user",
            content: message
          }
        ]
      }),
    });

    const data = await response.json();

    if (!data.choices) {
      console.log("FULL ERROR:", data);
      return res.json({ reply: "AI not responding properly ⚠️" });
    }

    res.json({
      reply: data.choices[0].message.content,
    });

  } catch (err) {
    console.log("AI ERROR:", err);
    res.json({
      reply: "AI is temporarily unavailable 🌿",
    });
  }
});

// ✅ AUTH ROUTES
app.use("/api/auth", authRoutes);

// ✅ DB CONNECT
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});