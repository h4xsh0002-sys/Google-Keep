README·md

Google Keep Clone

A full-stack notes app inspired by Google Keep. Create notes, edit them, archive them, move them to trash 
and restore them. Everything is saved in MongoDB, so your notes are still there after a reload.

Features
Add a note (press Enter in the "Take a note..." box)
Edit a note in place (Enter or the check icon to save, Escape or the X to cancel)
Archive and unarchive notes
Move notes to Trash, restore them, or delete them forever
Created date shown on every note card
Data stored in MongoDB Atlas through a REST API
Tech stack

Frontend

React (Vite)
React Router
Iconify (icons)

Backend

Node.js and Express
MongoDB Atlas with Mongoose
cors and dotenv
Project structure
project-root/
├── backend/
│   ├── models/
│   │   └── Note.js        # Mongoose schema
│   ├── server.js          # Express app and API routes
│   ├── package.json
│   ├── .env               # not committed (see below)
│   └── .env.example
└── googleKeep/            # React frontend
    ├── src/
    │   ├── components/    # Side, Navbar, NoteCard
    │   ├── pages/         # Notes, Archive, Trash, Reminders, EditLabels
    │   └── App.jsx
    └── package.json
How it works

A note has a status field: active, archived or trash. All notes live in one MongoDB collection, and the frontend splits them into the Notes, Archive and Trash pages by status. Archive, unarchive, delete and restore only change that one field.

API

Base URL: http://localhost:5000/api/notes

Method	Route	What it does
GET	/api/notes	Returns all notes
POST	/api/notes	Creates a note (body: { "text": "..." })
PATCH	/api/notes/:id	Updates the text and/or the status of one note
DELETE	/api/notes/:id	Deletes a note permanently

Example body to archive a note:

json
{ "status": "archived" }
Getting started
Requirements
Node.js 18 or newer
A free MongoDB Atlas account with a cluster, a database user, and your IP address added in Network Access
1. Clone the repository
bash
git clone <your-repository-url>
cd <project-folder>
2. Set up the backend
bash
cd backend
npm install

Create a .env file inside backend (see .env.example):

dotenv
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/keepdb?retryWrites=true&w=majority

Replace <user>, <password> and <cluster> with your own Atlas details. Never commit this file.

Start the server:

bash
npm start

You should see:

Connected to MongoDB
Server is running on http://localhost:5000
3. Set up the frontend

Open a second terminal:

bash
cd googleKeep
npm install
npm run dev

Open the address that Vite prints (usually http://localhost:5173).

The frontend calls the API at http://localhost:5000/api/notes. The address is set in src/components/Side.jsx. Change it if your backend runs on another port or host.

Environment variables
Variable	Description
PORT	Port for the Express server (default 5000)
MONGO_URI	MongoDB Atlas connection string, including the database name
Troubleshooting
bad auth: the username or password in MONGO_URI is wrong.
Timeout when connecting: your current IP address is not in the Atlas Network Access list.
CORS error in the browser: make sure the backend is running and app.use(cors()) comes before the routes in server.js.
Notes appear but are gone after reload: the frontend is not reaching the API. Open the browser's Network tab and check the POST request.
Planned improvements
Reminders and labels pages
Note background colors
User accounts, so each user sees only their own notes
Deploy the backend and move the API address into an environment variable

Author
Name — Harsh
