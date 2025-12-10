import React, { useEffect, useMemo, useState } from "react";
import NoteEditor from "./components/NoteEditor";
import NoteList from "./components/NoteList";
import ImportExport from "./components/ImportExport";
import useFuseSearch from "./hooks/useFuseSearch";
import { getNotes } from "./api/notesApi";
import "./index.css"

export default function App() {
  const [notes, setNotes] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    const all = await getNotes();
    setNotes(all);
    setLoading(false);
  };

  useEffect(() => { refresh(); }, []);

  const allTags = useMemo(() => {
    const s = new Set();
    for (const n of notes) {
      if (!n.tags) continue;
      for (const t of n.tags.split(",").map(x=>x.trim()).filter(Boolean)) s.add(t);
    }
    return Array.from(s).sort();
  }, [notes]);

  const { query, setQuery, results } = useFuseSearch(notes, { keys: ["title","body","tags"] });

  const visible = useMemo(() => {
    let r = results;
    if (selectedTag) {
      r = r.filter(n => (n.tags||"").split(",").map(x=>x.trim()).includes(selectedTag));
    }
    return r;
  }, [results, selectedTag]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 16, padding: 16, height: "100vh", boxSizing: "border-box" }}>
      <div style={{ overflowY: "auto" }}>
        <h2>ContextMate</h2>
        <NoteEditor onSaved={refresh}/>
        <div style={{ marginTop: 12 }}>
          <ImportExport onImported={refresh} />
        </div>
        <div style={{ marginTop: 12 }}>
          <input placeholder="Search..." value={query} onChange={e=>setQuery(e.target.value)} style={{width:"100%", marginBottom:8}}/>
          <select style={{width:"100%"}} value={selectedTag} onChange={e => setSelectedTag(e.target.value)}>
            <option value="">All tags</option>
            {allTags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div style={{ overflowY: "auto", paddingRight: 8 }}>
        {loading ? <p>Loading...</p> : <NoteList notes={visible} onDeleted={refresh} />}
      </div>
    </div>
  );
}
