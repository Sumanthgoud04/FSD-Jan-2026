import { Link } from "react-router-dom";

function Notes({ notes }) {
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