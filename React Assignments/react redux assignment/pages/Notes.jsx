import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Notes() {
  const notes = useSelector((state) => state.notes.notes);

  return (
    <div>
      <h1>All Notes</h1>

      {notes.length === 0 ? (
        <p>No notes available.</p>
      ) : (
        <ul>
          {notes.map((note) => (
            <li key={note.id}>
              <Link to={`/notes/${note.id}`}>
                {note.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Notes;