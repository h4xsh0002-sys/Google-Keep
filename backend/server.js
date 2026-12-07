import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Note from "./models/Note.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/notes", async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: 1});
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.post("/api/notes", async (req, res) => {
  try {
    const note = await Note.create({ text: req.body.text });
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.patch("/api/notes/:id", async (req, res) =>{
  try {
    const update = {};
    if (req.body.text !== undefined) update.text = req.body.text;
    if (req.body.status) {
      update.status = req.body.status;
      update.archivedAt = req.body.status === "archived" ? new Date() : null;
    }
    const note = await Note.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete("/api/notes/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

const port = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => console.error("MongoDB connection failed:", err.message));
  