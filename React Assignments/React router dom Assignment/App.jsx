import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy, useState } from "react";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import Notes from "./pages/Notes";
import NoteDetail from "./pages/NoteDetail";
import NotFound from "./pages/NotFound";

const AddNote = lazy(() => import("./pages/AddNote"));

const initialNotes = [
  { id: 1, title: "First note", body: "This is my first note." },
  { id: 2, title: "Shopping", body: "Milk, eggs, bread." },
];

function App() {
  const [notes, setNotes] = useState(initialNotes);

  const addNote = (title, body) => {
    const newNote = {
      id: Date.now(),
      title,
      body,
    };

    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route
            path="notes"
            element={<Notes notes={notes} />}
          />

          <Route
            path="notes/:id"
            element={
              <NoteDetail
                notes={notes}
                deleteNote={deleteNote}
              />
            }
          />

          <Route
            path="add"
            element={
              <Suspense fallback={<h2>Loading...</h2>}>
                <AddNote addNote={addNote} />
              </Suspense>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;