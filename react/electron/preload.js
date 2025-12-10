const { contextBridge, ipcRenderer } = require("electron");

try {
  console.log("preload loaded (CommonJS)");
} catch (err) {
  console.error("preload top-level error", err);
}

contextBridge.exposeInMainWorld("api", {
  getNotes: () => ipcRenderer.invoke("get-notes"),
  createNote: (note) => ipcRenderer.invoke("create-note", note),
  exportNotes: () => ipcRenderer.invoke("export-notes"),
  importNotes: () => ipcRenderer.invoke("import-notes"),
  deleteNote: (id) => ipcRenderer.invoke("delete-note", id),
});
