import React from 'react'
import { Icon } from "@iconify/react";
import NoteCard from "../components/NoteCard";
import './pages.css';

export default function Archive({ archive = [], onArchive, onUnarchive, onDelete }) {
  
  return (
    <div>
    {
      archive.length === 0 ? (
        <div className="mid">
          <Icon id='in' icon="boxicons:archive-arrow-down" width="25" height="25" />
          <p>Your archived notes appear here</p>
        </div>
      ) : (
        <div className="cards">
          {archive.map((note) => (
            <NoteCard
              key={note._id}
              id={note._id}
              text={note.text}
              createdAt={note.createdAt}
              archivedAt={note.archivedAt}
              isArchive={true}
              onArchive={onArchive}
              onDelete={onDelete}
              onUnarchive={onUnarchive}
            />
          ))}
        </div>
      )
    }
   </div>
  )
}
