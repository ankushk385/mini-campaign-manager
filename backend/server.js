const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

// Mongoose model
const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["Email", "WhatsApp"], required: true },
  description: String,
  status: { type: String, default: "Draft" },
  sent: { type: Number, default: 0 },
  replies: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});
const Campaign =
  mongoose.models.Campaign || mongoose.model("Campaign", campaignSchema);

// In-memory fallback store (used if no MongoDB URL provided)
const fallbackStore = [];

// Connect to MongoDB if URL provided
const mongoUrl = process.env.MONGO_URL || "";
if (mongoUrl) {
  mongoose
    .connect(mongoUrl, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));
} else {
  console.log("No MONGO_URL provided — using in-memory fallback store");
}

// Routes
app.get("/campaigns", async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const campaigns = await Campaign.find().sort({ createdAt: -1 }).lean();
      return res.json(campaigns);
    } else {
      return res.json(fallbackStore.slice().reverse());
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/campaigns", async (req, res) => {
  try {
    const { name, type, description } = req.body;
    if (!name || !type)
      return res.status(400).json({ error: "name and type are required" });

    if (mongoose.connection.readyState === 1) {
      const c = new Campaign({ name, type, description, status: "Active" });
      await c.save();
      return res.status(201).json(c);
    } else {
      const c = {
        _id: (Date.now() + Math.random()).toString(36),
        name,
        type,
        description,
        status: "Active",
        sent: 0,
        replies: 0,
        createdAt: new Date(),
      };
      fallbackStore.push(c);
      return res.status(201).json(c);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Simple health route
app.get("/", (req, res) => res.send("Mini Campaign Manager API"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Server listening on", PORT));
