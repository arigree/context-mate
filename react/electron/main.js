import { app, BrowserWindow, ipcMain, dialog } from "electron";
import path from "path";
import fs from "fs";
import Database from "better-sqlite3";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow;
let db;

function initDatabase() {
  try {
    const dbPath = path.join(app.getPath("userData"), "contextmate.db");
    db = new Database(dbPath);

    db.exec(`
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        body TEXT,
        tags TEXT,
        source_url TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);
  } catch (err) {
    console.error("DB init error:", err);
    throw err;
  }
}

async function tryLoadDevURL(win, urls) {
  for (const u of urls) {
    try {
      await win.loadURL(u);
      console.log("Loaded dev URL:", u);
      return true;
    } catch (_) {}
  }
  return false;
}

function createWindow() {
  const preloadPath = path.join(__dirname, "preload.js");

  mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    backgroundColor: "#0F1724",
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const isDev = !app.isPackaged;

  const candidates = [
    process.env.VITE_DEV_SERVER_URL,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
  ].filter(Boolean);

  tryLoadDevURL(mainWindow, candidates).then((found) => {
    if (!found) {
      const indexPath = path.join(__dirname, "../react/build/index.html");
      mainWindow
        .loadFile(indexPath)
        .catch((err) =>
          console.error("Failed to load packaged index.html:", err)
        );
    }
    // for testing
    // if (isDev) {
    //   mainWindow.webContents.openDevTools({ mode: "detach" });
    // }
  });
}

ipcMain.handle("get-notes", () => {
  try {
    return db.prepare("SELECT * FROM notes ORDER BY created_at DESC").all();
  } catch (err) {
    console.error("get-notes failed", err);
    return [];
  }
});

ipcMain.handle("create-note", (event, note) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO notes (title, body, tags, source_url)
      VALUES (@title, @body, @tags, @sourceUrl)
    `);
    const info = stmt.run({
      title: note.title ?? "",
      body: note.body ?? "",
      tags: note.tags ?? "",
      sourceUrl: note.sourceUrl ?? "",
    });
    return { id: info.lastInsertRowid };
  } catch (err) {
    console.error("create-note failed", err);
    throw err;
  }
});

ipcMain.handle("export-notes", async () => {
  try {
    const notes = db
      .prepare("SELECT * FROM notes ORDER BY created_at DESC")
      .all();

    const { filePath, canceled } = await dialog.showSaveDialog({
      title: "Export ContextMate notes",
      defaultPath: `contextmate-${new Date().toISOString().slice(0, 10)}.json`,
      filters: [{ name: "JSON", extensions: ["json"] }],
    });

    if (canceled || !filePath) return { canceled: true };

    fs.writeFileSync(filePath, JSON.stringify(notes, null, 2), "utf-8");
    return { canceled: false, filePath };
  } catch (err) {
    console.error("export-notes failed", err);
    throw err;
  }
});

ipcMain.handle("import-notes", async () => {
  try {
    const { canceled, filePaths } = await dialog.showOpenDialog({
      title: "Import ContextMate notes (JSON)",
      properties: ["openFile"],
      filters: [{ name: "JSON", extensions: ["json"] }],
    });
    if (canceled || !filePaths?.length) return { canceled: true };

    const raw = fs.readFileSync(filePaths[0], "utf-8");
    const items = JSON.parse(raw);

    const insert = db.prepare(`
      INSERT INTO notes (title, body, tags, source_url, created_at)
      VALUES (@title, @body, @tags, @source_url, @created_at)
    `);

    const insertMany = db.transaction((rows) => {
      for (const r of rows) {
        insert.run({
          title: r.title ?? "",
          body: r.body ?? "",
          tags: r.tags ?? "",
          source_url: r.source_url ?? r.sourceUrl ?? "",
          created_at: r.created_at ?? new Date().toISOString(),
        });
      }
    });

    insertMany(items);
    return { canceled: false, imported: items.length };
  } catch (err) {
    console.error("import-notes failed", err);
    throw err;
  }
});

ipcMain.handle("delete-note", (event, id) => {
  try {
    const stmt = db.prepare("DELETE FROM notes WHERE id = ?");
    const info = stmt.run(id);
    return { success: info.changes > 0 };
  } catch (err) {
    console.error("delete-note failed", err);
    return { success: false, error: String(err) };
  }
});

app.whenReady().then(() => {
  initDatabase();
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
