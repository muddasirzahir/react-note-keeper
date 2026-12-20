import { useState, useEffect } from "react";

const load = () => JSON.parse(localStorage.getItem("notes") || "[]");

export default function App() {
  const [notes, setNotes] = useState(load);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const add = (e) => {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;
    setNotes([{ id: Date.now(), title, body }, ...notes]);
    setTitle("");
    setBody("");
  };

  const remove = (id) => setNotes(notes.filter((n) => n.id !== id));

  return (
    <div className="app">
      <h1>Note Keeper</h1>
      <form onSubmit={add} className="form">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Note..." rows={3} />
        <button type="submit">Save note</button>
      </form>
      <div className="grid">
        {notes.map((n) => (
          <div className="card" key={n.id}>
            <h3>{n.title}</h3>
            <p>{n.body}</p>
            <button className="del" onClick={() => remove(n.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
