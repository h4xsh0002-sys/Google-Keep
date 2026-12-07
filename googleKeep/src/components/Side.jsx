import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import "./side.css";
import { Link, Routes, Route } from "react-router-dom";

//pages
import Notes from "../pages/Notes";
import Reminders from "../pages/Reminders";
import EditLabels from "../pages/EditLabels";
import Archive from "../pages/Archive";
import Trash from "../pages/Trash";

const API = "http://localhost:5000/api/notes";

export default function Side({ isOpen }) {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);
  const [archive, setArchive] = useState([]);
  const [trash, setTrash] = useState([]);

  // load all notes once and split them by status
  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then((all) => {
        setNotes(all.filter((n) => n.status === "active"));
        setArchive(all.filter((n) => n.status === "archived"));
        setTrash(all.filter((n) => n.status === "trash"));
      })
      .catch((err) => console.error("Failed to load notes:", err));
  }, []);

  // one helper for every change to a single note
  const updateNote = async (id, body) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("Update failed");
    return res.json();
  };

  const addNote = async () => {
    if (text.trim() === "") return;
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const note = await res.json();
    setNotes([...notes, note]);
    setText("");
  };

  const handleEdit = async (id, newText) => {
    if (newText.trim() === "") return;
    const updated = await updateNote(id, { text: newText });
    setNotes(notes.map((n) => (n._id === id ? updated : n)));
  };

  const handleDelete = async (id) => {
    const updated = await updateNote(id, { status: "trash" });
    setNotes(notes.filter((n) => n._id !== id));
    setTrash([...trash, updated]);
  };

  const handleRestore = async (id) => {
    const updated = await updateNote(id, { status: "active" });
    setTrash(trash.filter((n) => n._id !== id));
    setNotes([...notes, updated]);
  };

  const handleDeleteForever = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setTrash(trash.filter((n) => n._id !== id));
  };

  const handleArchive = async (id) => {
    const updated = await updateNote(id, { status: "archived" });
    setNotes(notes.filter((n) => n._id !== id));
    setArchive([...archive, updated]);
  };

  const onUnarchive = async (id) => {
    const updated = await updateNote(id, { status: "active" });
    setArchive(archive.filter((n) => n._id !== id));
    setNotes([...notes, updated]);
  };

  return (
    <div className="layout">
      {!isOpen && (
        <div className="side">
          <Link to="/">
            <Icon id="ico" icon="boxicons:light-bulb" width="25" height="25" />
          </Link>
          <Link to="/reminders">
            <Icon id="ico" icon="ant-design:bell-twotone" width="25" height="25" />
          </Link>
          <Link to="/editLabels">
            <Icon id="ico" icon="boxicons:pencil" width="25" height="25" />
          </Link>
          <Link to="/archive">
            <Icon id="ico" icon="boxicons:archive-arrow-down" width="25" height="25" />
          </Link>
          <Link to="/trash">
            <Icon id="ico" icon="bi:trash" width="25" height="25" />
          </Link>
        </div>
      )}

      {isOpen && (
        <div className="side-open">
          <div className="line">
            <Link to="/">
              <Icon id="ico" icon="boxicons:light-bulb" width="25" height="25" />
              <p id="ico">Notes</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/reminders">
              <Icon id="ico" icon="ant-design:bell-twotone" width="25" height="25" />
              <p id="ico">Reminders</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/editLabels">
              <Icon id="ico" icon="boxicons:pencil" width="25" height="25" />
              <p id="ico">Edit labels</p>
            </Link>
          </div>
          <div className="line">
            <Link to="/archive">
              <Icon id="ico" icon="boxicons:archive-arrow-down" width="25" height="25" />
              <p id="ico">Archive</p>
            </Link>
          </div>
          <div className="line">
            <Link id="ico" to="/trash">
              <Icon icon="bi:trash" width="25" height="25" />
              <p id="ico">Trash</p>
            </Link>
          </div>
        </div>
      )}

      <div className="main">
        <div className="no">
          <div id="note">
            <input
              id="inp"
              type="text"
              placeholder="Take a note..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addNote()}
            />
            <Icon className="ic" icon="mdi:checkbox-outline" width="25" height="25" />
            <Icon className="ic" icon="boxicons:pencil-draw-filled" width="25" height="25" />
            <Icon className="ic" icon="lineicons:gallery" width="25" height="25" />
          </div>
        </div>

        <div className="routes">
          <Routes>
            <Route
              path="/"
              element={
                <Notes
                  notes={notes}
                  onDelete={handleDelete}
                  onArchive={handleArchive}
                  onEdit={handleEdit}
                />
              }
            />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/editLabels" element={<EditLabels />} />
            <Route
              path="/archive"
              element={
                <Archive
                  archive={archive}
                  onArchive={handleArchive}
                  onUnarchive={onUnarchive}
                />
              }
            />
            <Route
              path="/trash"
              element={
                <Trash
                  trash={trash}
                  onRestore={handleRestore}
                  onDeleteForever={handleDeleteForever}
                />
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}
