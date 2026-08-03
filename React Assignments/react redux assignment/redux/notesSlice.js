import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notes: [
    {
      id: 1,
      title: "First note",
      body: "This is my first note.",
    },
    {
      id: 2,
      title: "Shopping",
      body: "Milk, eggs, bread.",
    },
  ],
};

const notesSlice = createSlice({
  name: "notes",
  initialState,

  reducers: {
    addNote: (state, action) => {
      state.notes.push({
        id: Date.now(),
        title: action.payload.title,
        body: action.payload.body,
      });
    },

    deleteNote: (state, action) => {
      state.notes = state.notes.filter(
        (note) => note.id !== action.payload
      );
    },

    // Optional
    editNote: (state, action) => {
      const note = state.notes.find(
        (note) => note.id === action.payload.id
      );

      if (note) {
        note.title = action.payload.title;
        note.body = action.payload.body;
      }
    },
  },
});

export const { addNote, deleteNote, editNote } =
  notesSlice.actions;

export default notesSlice.reducer;