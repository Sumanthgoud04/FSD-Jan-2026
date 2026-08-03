import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addNote } from "../redux/notesSlice";

function AddNote() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "" || body.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addNote({
        title,
        body,
      })
    );

    setTitle("");
    setBody("");

    navigate("/notes");
  };

  return (
    <div>
      <h1>Add New Note</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Title</label>
          <br />

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title"
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Body</label>
          <br />

          <textarea
            rows="5"
            cols="40"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter note body"
          ></textarea>
        </div>

        <button type="submit">
          Add Note
        </button>
      </form>
    </div>
  );
}

export default AddNote;