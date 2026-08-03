import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteNote } from "../redux/notesSlice";

function NoteDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const notes = useSelector((state) => state.notes.notes);

  const note = notes.find((note) => note.id === Number(id));

  if (!note) {
    return <h2>Note not found</h2>;
  }

  const handleDelete = () => {
    dispatch(deleteNote(note.id));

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