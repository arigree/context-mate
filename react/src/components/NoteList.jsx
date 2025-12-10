// react/src/components/NoteList.jsx
import React, { useState } from "react";
import { deleteNote } from "../api/notesApi";
import { motion, AnimatePresence } from "framer-motion";

export default function NoteList({ notes, onDeleted }) {
  const [openId, setOpenId] = useState(null);

  const handleDelete = async (id, title) => {
    const ok = window.confirm(
      `Delete "${title || "untitled"}"? This cannot be undone.`
    );
    if (!ok) return;
    try {
      const res = await deleteNote(id);
      if (res?.success) {
        // allow parent to refresh data from DB
        if (onDeleted) onDeleted();
      } else {
        alert("Delete failed: " + (res?.error || "unknown"));
      }
    } catch (err) {
      console.error("deleteNote error", err);
      alert("Delete failed: " + (err.message || err));
    }
  };

  return (
    <div style={{ padding: 8 }}>
      <AnimatePresence initial={false}>
        {notes.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="muted">No notes yet</p>
          </motion.div>
        ) : null}

        {notes.map((note) => (
          <motion.div
            key={note.id}
            layout
            initial={{ opacity: 0, y: 8, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ x: -160, opacity: 0, scale: 0.98 }}
            transition={{
              layout: { duration: 0.18 },
              default: { duration: 0.18 },
            }}
            className="note-card"
            style={{ marginBottom: 10 }}
          >
            <div className="note-meta" style={{ alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div className="note-title">{note.title || "(untitled)"}</div>
                <div style={{ marginTop: 6 }}>
                  {(note.tags || "")
                    .split(",")
                    .filter(Boolean)
                    .map((t) => (
                      <span key={t} className="tag-pill">
                        {t}
                      </span>
                    ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button
                  className="btn"
                  onClick={() => setOpenId(openId === note.id ? null : note.id)}
                >
                  {openId === note.id ? "Close" : "Preview"}
                </button>

                <button
                  className="btn btn-destructive"
                  onClick={() => handleDelete(note.id, note.title)}
                >
                  Delete
                </button>
              </div>
            </div>

            <div className="note-body">
              {note.body?.length > 220
                ? note.body.slice(0, 220) + "…"
                : note.body}
            </div>

            <AnimatePresence initial={false}>
              {openId === note.id ? (
                <motion.div
                  key={"preview-" + note.id}
                  className="preview"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ x: 160, opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  style={{ overflow: "hidden" }}
                >
                  <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
                    {note.body}
                  </pre>
                  {note.source_url ? (
                    <div style={{ marginTop: 8 }}>
                      <a
                        href={note.source_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {note.source_url}
                      </a>
                    </div>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
