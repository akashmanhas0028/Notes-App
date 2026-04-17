import React, { useState, useEffect } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes"));
    if (saved) setNotes(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const submitHandler = () => {
    if (!title.trim() && !details.trim()) {
      setError("Please add a title or details before saving.");
      return;
    }

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = { ...updated[editIndex], title, details };
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes((prev) => [
        ...prev,
        { id: Date.now(), title, details },
      ]);
    }

    setTitle("");
    setDetails("");
    setError("");
  };

  const deleteNote = (id) => {
    if (window.confirm("Delete this note?")) {
      setNotes((prev) => prev.filter((note) => note.id !== id));
    }
  };

  const startEdit = (note, index) => {
    setTitle(note.title);
    setDetails(note.details);
    setEditIndex(index);
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-900 text-white">

      {/* Left Section */}
      <div className="flex flex-col w-full lg:w-1/2 p-6 gap-4">
        <h1 className="text-2xl font-bold">Notes App</h1>

        <input
          className="px-4 py-2 w-full border-2 border-gray-600 rounded-xl bg-gray-700"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />

        <textarea
          className="px-4 py-2 w-full h-24 border-2 border-gray-600 rounded-xl bg-gray-700"
          placeholder="Details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            setError("");
          }}
        />

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button
          onClick={submitHandler}
          className="bg-white text-black py-2 rounded-xl font-semibold"
        >
          {editIndex !== null ? "Update Note" : "Add Note"}
        </button>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 bg-gray-800 p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            Notes ({filteredNotes.length})
          </h2>

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-2 py-1 rounded bg-gray-700"
          />
        </div>

        {filteredNotes.length === 0 ? (
          <p className="text-gray-400 mt-6">No notes found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 max-h-[70vh] overflow-auto">
            {filteredNotes.map((note, index) => (
              <div
                key={note.id}
                className="bg-yellow-100 text-black p-4 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-lg">{note.title}</h3>
                  <p className="text-sm mt-2">{note.details}</p>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => startEdit(note, index)}
                    className="bg-blue-500 text-white px-2 py-1 rounded text-xs"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
