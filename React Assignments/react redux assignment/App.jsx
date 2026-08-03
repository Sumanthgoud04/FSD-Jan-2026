import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import Notes from "./pages/Notes";
import NoteDetail from "./pages/NoteDetail";
import NotFound from "./pages/NotFound";

const AddNote = lazy(() => import("./pages/AddNote"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="notes" element={<Notes />} />

          <Route
            path="notes/:id"
            element={<NoteDetail />}
          />

          <Route
            path="add"
            element={
              <Suspense fallback={<h2>Loading...</h2>}>
                <AddNote />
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