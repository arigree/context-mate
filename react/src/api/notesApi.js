export async function getNotes() {
  if (!window.api?.getNotes) return [];
  return await window.api.getNotes();
}

export async function createNote(note) {
  if (!window.api?.createNote) throw new Error("API missing");
  return await window.api.createNote(note);
}

export async function exportNotesFile() {
  if (!window.api?.exportNotes) throw new Error("API missing");
  return await window.api.exportNotes();
}
export async function importNotesFile() {
  if (!window.api?.importNotes) throw new Error("API missing");
  return await window.api.importNotes();
}

export async function deleteNote(id) {
  if (!window.api?.deleteNote) throw new Error("API missing");
  return await window.api.deleteNote(id);
}
