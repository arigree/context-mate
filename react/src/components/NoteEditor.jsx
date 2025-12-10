import React, { useState } from "react";
import { createNote } from "../api/notesApi";

export default function NoteEditor({ onSaved }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");

  const save = async () => {
    await createNote({ title, body, tags, sourceUrl });
    setTitle(""); setBody(""); setTags(""); setSourceUrl("");
    if (onSaved) onSaved();
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} style={{width:"100%", marginBottom:8}}/>
      <textarea placeholder="Body or code snippet" value={body} onChange={e=>setBody(e.target.value)} rows={6} style={{width:"100%", marginBottom:8}}/>
      <input placeholder="tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} style={{width:"100%", marginBottom:8}}/>
      <input placeholder="source URL (optional)" value={sourceUrl} onChange={e=>setSourceUrl(e.target.value)} style={{width:"100%", marginBottom:8}}/>
      <button onClick={save}>Save</button>
    </div>
  );
}
