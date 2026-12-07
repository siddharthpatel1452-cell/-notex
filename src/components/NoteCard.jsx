
function NoteCard({ note, onDelete }) {
  return (
    <div className="note-card">
      <div className="note-card-header">
        <h3>{note.title}</h3>

        <button
          className="delete-btn"
          onClick={() => onDelete(note._id)}
          title="Delete note"
        >
          ×
        </button>
      </div>

      <p>{note.desc}</p>

      <div className="note-footer">
        <span>{note.category}</span>
        <span>{note.date}</span>
      </div>
    </div>
  );
}

export default NoteCard;
