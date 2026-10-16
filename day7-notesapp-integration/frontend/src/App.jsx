import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import api from "./api/axios";
import NoteCard from "./components/NoteCard";

const App = () => {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();
  const [editNote, setEditNote] = useState(null);

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // delete
  const handleDelete = async (id) => {
    try {
      const res = await api.delete(`/delete/${id}`);
      console.log(res);
      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await api.get(`/note/${id}`);
      const noteData = res.data.data;
      console.log(noteData);
      setEditNote(noteData);
      console.log("editnoteis", editNote);

      navigate("/manage-notes", { state: { editNote: noteData } });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {notes && notes.length > 0 ? (
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                All Notes
              </h1>
              <p className="text-sm text-zinc-400 mt-1">
                You have {notes.length} saved note{notes.length > 1 ? "s" : ""}
              </p>
            </div>
            <Link
              to="/manage-notes"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-colors cursor-pointer"
            >
              <FiPlus className="text-lg" />
              <span>Add Note</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                title={note.title}
                description={note.description}
                onDelete={() => handleDelete(note._id)}
                onEdit={() => handleEdit(note._id)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Notes App
          </h1>
          <p className="text-lg text-zinc-400 mt-2">
            Manage your notes with ease
          </p>
          <Link
            to="/manage-notes"
            className="inline-flex items-center gap-2 px-6 py-3 mt-6 text-white bg-indigo-600 rounded-full hover:bg-indigo-500 transition-colors cursor-pointer"
          >
            <FiPlus className="text-xl" />
            <span className="font-medium">Manage Notes</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default App;
