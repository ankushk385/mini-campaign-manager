const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(express.json());
app.use(cors());

const MONGO_URL = process.env.MONGO_URL;
const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

// Schema
const CampaignSchema = new mongoose.Schema({
  name: String,
  type: String,
  description: String,
  status: { type: String, default: "Active" },
  sent: { type: Number, default: 0 },
  replies: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const Campaign = mongoose.model("Campaign", CampaignSchema);

// Routes
app.get("/campaigns", async (req, res) => {
  const campaigns = await Campaign.find();
  res.json(campaigns);
});

app.post("/campaigns", async (req, res) => {
  const { name, type, description } = req.body;
  const newCampaign = new Campaign({ name, type, description });
  await newCampaign.save();
  res.json({ success: true, campaign: newCampaign });
});

app.post("/campaigns/:id/send", async (req, res) => {
  const { id } = req.params;
  const campaign = await Campaign.findById(id);
  if (!campaign) return res.status(404).json({ error: "Campaign not found" });
  campaign.sent += 1;
  await campaign.save();
  res.json({ success: true, sent: campaign.sent });
});

app.listen(PORT, () => console.log("🚀 Server running on port 5000"));
