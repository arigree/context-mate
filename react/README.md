# ContextMate

_A lightweight cross-platform personal knowledge assistant for quickly capturing, searching, and organizing notes & code snippets._

ContextMate helps knowledge workers and students keep track of quick notes, small facts, and code snippets without breaking focus. Instead of juddling multiple apps, tabs, and tools, ContextMate provides a fast, searchable desktop workspace with inline previews, fuzzy search, tagging, and JSON import/export.

## Features

- Create & save snippets

  - Add notes with a title, body, tags, and option source URL.

- Instant Fuzzy search (Fuse.js)

  - Search across titles, bodies, and tags with typo-tolerant matching.

- Tag filtering

  - Filter by tags to quickly narrow the list.

- Inline preview

  - Expand items to preview full content without leaving the list view.

- Export to JSON / Import from JSON

  - Easily back up or transfer your notes.

- Delete notes with animations

  - Notes slide out beautifully when removed.

- Local persistent storage (SQLite)

  - Your data is stored securely on your machine using SQLite via better-sqlite3.

- Modern UI with subtle animations

  - Styled React UI with framer-motion animations.

- Packaged as an Electron desktop app

  - Works on Windows, macOS, and Linux.

## Tech Stack

| Layer      |       Tech       |
| :--------- | :--------------: |
| Frontend   |   React + Vite   |
| Database   |      SQLite      |
| Search     |     Fuse.js      |
| Animations |  framer-motion   |
| Styling    |    Custom CSS    |
| Packaging  | electron-builder |

## Running Locally

1. Clone the repo

   - `git clone https://github.com/arigree/context-mate`

2. Install dependencies

   - `npm install`

3. Install React/Vite dependencies

   - `cd react`
   - `npm install`

4. Start the development environment

   - `cd react`
   - `npm run dev`
   - `npm run electron:dev`

5. Build the production desktop app
   - `npm run build`
   - `npm run package`

## Thank you for visiting
