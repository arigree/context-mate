import React, { useState } from "react";
import { createNote } from "../api/notesApi";

export default function NoteEditor({ onSaved }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");

  const save = async () => {
    await createNote({ title, body, tags, sourceUrl });
    setTitle("");
    setBody("");
    setTags("");
    setSourceUrl("");
    if (onSaved) onSaved();
  };

  return (
    <div className="panel note-editor">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>New</div>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ fontSize: 16, marginTop: 6 }}
          />
        </div>
        <div>
          <button className="btn" onClick={save}>
            Save
          </button>
        </div>
      </div>

      <textarea
        placeholder="Paste code or notes..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={6}
        style={{ marginTop: 12 }}
      />

      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <input
          placeholder="tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <input
          placeholder="source URL (optional)"
          value={sourceUrl}
          onChange={(e) => setSourceUrl(e.target.value)}
        />
      </div>
    </div>
  );
}
