import React, { useState } from "react";

export default function NoteList({ notes }) {
  const [openId, setOpenId] = useState(null);
  return (
    <div>
      {notes.length === 0 ? <p>No notes yet</p> : null}
      {notes.map(note => (
        <div key={note.id} style={{ borderBottom: "1px solid #eee", padding: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <strong>{note.title || "(untitled)"}</strong>
              <div style={{ fontSize: 12, color: "#666" }}>{note.tags}</div>
            </div>
            <div>
              <button onClick={() => setOpenId(openId === note.id ? null : note.id)}>{openId === note.id ? "Hide" : "Preview"}</button>
            </div>
          </div>
          {openId === note.id ? (
            <div style={{ marginTop: 8, background: "#fafafa", padding: 8, borderRadius: 6 }}>
              <pre style={{whiteSpace: "pre-wrap"}}>{note.body}</pre>
              {note.source_url ? <a href={note.source_url} target="_blank" rel="noreferrer">Source</a> : null}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
