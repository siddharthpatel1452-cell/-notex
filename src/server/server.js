import Note from "./models/Note.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";

// Load environment variables
dotenv.config({ path: "src/server/.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("Notex Backend is Running!");
});

 // Get all notes
app.get("/api/notes", async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new note
app.post("/api/notes", async (req, res) => {
  try {
    const { title, desc, category, date } = req.body;

const note = await Note.create({
  title,
  desc,
  category,
  date
});

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.delete("/api/notes/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// Server configuration
const PORT = process.env.PORT || 5000;

// Start backend server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

// Handle startup errors
startServer().catch((error) => {
  console.error("Server startup failed:", error.message);
});
