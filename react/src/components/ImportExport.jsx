import React from "react";
import { exportNotesFile, importNotesFile } from "../api/notesApi";

export default function ImportExport({ onImported }) {
  const doExport = async () => {
    try {
      const res = await exportNotesFile();
      if (!res?.canceled) alert("Exported to " + res.filePath);
    } catch (err) {
      alert("Export failed: " + (err.message || err));
    }
  };

  const doImport = async () => {
    try {
      const res = await importNotesFile();
      if (!res?.canceled) {
        alert(`Imported ${res.imported} items`);
        if (onImported) onImported();
      }
    } catch (err) {
      alert("Import failed: " + (err.message || err));
    }
  };

  return (
    <div style={{ display: "flex", gap: 8 }}>
      <button onClick={doExport}>Export JSON</button>
      <button onClick={doImport}>Import JSON</button>
    </div>
  );
}
