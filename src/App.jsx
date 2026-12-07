
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NoteCard from "./components/NoteCard";
import "./App.css";

const API_URL = "https://notex-backend-sfya.onrender.com/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("Learning");
  const [search, setSearch] = useState("");

  // Fetch notes from MongoDB when app loads
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch notes");
        }

        const data = await response.json();
        setNotes(data);
      } catch (error) {
        console.error("Error fetching notes:", error);
      }
    };

    fetchNotes();
  }, []);

  // Save note to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim() === "" || desc.trim() === "") {
      alert("Please enter title and description");
      return;
    }

    const newNote = {
      title: title.trim(),
      desc: desc.trim(),
      category: category,
      date: new Date().toLocaleDateString(),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newNote),
      });

      if (!response.ok) {
        throw new Error("Failed to save note");
      }

      const savedNote = await response.json();

      setNotes([...notes, savedNote]);

      setTitle("");
      setDesc("");
      setCategory("Learning");

      alert("Note saved successfully!");
    } catch (error) {
      console.error("Error saving note:", error);
      alert("Could not save note. Check your backend.");
    }
  };

  // Delete note from displayed list
  
const handleDelete = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete note");
    }

    setNotes(notes.filter((note) => note._id !== id));
  } catch (error) {
    console.error("Delete error:", error);
    alert("Could not delete note");
  }
};


  // Search notes
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Navbar />

      <main className="container" id="home">
        <section className="hero">
          <div>
            <p className="subtitle">YOUR PERSONAL WORKSPACE</p>
            <h1>Organize your thoughts.</h1>
            <p className="hero-text">
              Capture your ideas, manage your notes,
              and keep everything in one place.
            </p>
          </div>

          <div className="hero-icon">📝</div>
        </section>

        <section className="create-section">
          <h2>Create a new note</h2>

          <form onSubmit={handleSubmit} className="note-form">
            <input
              type="text"
              placeholder="Note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Write your thoughts here..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Learning">Learning</option>
              <option value="College">College</option>
              <option value="Project">Project</option>
              <option value="Personal">Personal</option>
            </select>

            <button type="submit" className="add-btn">
              + Add Note
            </button>
          </form>
        </section>

        <section className="notes-section" id="notes">
          <div className="notes-heading">
            <div>
              <h2>My Notes</h2>
              <p>{notes.length} notes saved</p>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {filteredNotes.length === 0 && (
            <p className="empty-message">No notes found.</p>
          )}
        </section>
      </main>

      <footer>
        <p>NoteX © 2026 | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
