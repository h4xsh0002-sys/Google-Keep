import React from 'react'
import { Icon } from "@iconify/react";
import NoteCard from "../components/NoteCard";
import './pages.css';

export default function Notes({ notes = [], onDelete, onArchive, onEdit }) {
  if (notes.length === 0) {
    return (
      <div className="mid">
        <Icon id="in" icon="boxicons:light-bulb" />
        <p>Notes you add appear here</p>
      </div>
    )
  }

  return (
    <div className="cards">
      {notes.map((note) => (
        <NoteCard
          key={note._id}
          id={note._id}
          text={note.text}
          onDelete={onDelete}
          onArchive={onArchive}
          createdAt= {note.createdAt}
          onEdit= {onEdit}
        />
      ))}
    </div>
  )
}