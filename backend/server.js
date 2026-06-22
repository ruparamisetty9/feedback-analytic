const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const FeedbackSchema = new mongoose.Schema({
    name: String,
    feedback: String,
    sentiment: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Feedback = mongoose.model("Feedback", FeedbackSchema);

app.post("/feedback", async (req, res) => {
    try {
        const { name, feedback, sentiment } = req.body;

        const newFeedback = new Feedback({
            name,
            feedback,
            sentiment
        });

        await newFeedback.save();

        res.status(201).json({
            message: "Feedback Saved"
        });

    } catch (err) {
        res.status(500).json(err);
    }
});

app.get("/feedback", async (req, res) => {
    try {
        const feedbacks = await Feedback.find();

        res.json(feedbacks);

    } catch (err) {
        res.status(500).json(err);
    }
});

app.get("/stats", async (req, res) => {
    try {

        const positive = await Feedback.countDocuments({
            sentiment: "Positive"
        });

        const neutral = await Feedback.countDocuments({
            sentiment: "Neutral"
        });

        const negative = await Feedback.countDocuments({
            sentiment: "Negative"
        });

        res.json({
            positive,
            neutral,
            negative
        });

    } catch (err) {
        res.status(500).json(err);
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});