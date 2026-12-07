
import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    default: "Learning",
  },
  date: {
    type: String,
    default: "",
  },
});

const Note = mongoose.model("Note", noteSchema);

export default Note;
