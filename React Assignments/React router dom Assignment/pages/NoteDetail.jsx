import { useNavigate, useParams } from "react-router-dom";

function NoteDetail({ notes, deleteNote }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find((note) => note.id === Number(id));

  if (!note) {
    return (
      <div>
        <h2>Note not found</h2>
      </div>
    );
  }

  const handleDelete = () => {
    deleteNote(note.id);
    navigate("/notes");
  };

  return (
    <div>
      <h1>{note.title}</h1>

      <p>{note.body}</p>

      <button onClick={handleDelete}>
        Delete Note
      </button>
    </div>
  );
}

export default NoteDetail;