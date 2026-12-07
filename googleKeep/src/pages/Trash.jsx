import React from 'react'
import { Icon } from "@iconify/react";
import NoteCard from "../components/NoteCard";
import './pages.css';

export default function Trash({ trash = [], onRestore, onDeleteForever }) {
  return (
    <div className="trash">
      <div id="para">
        <span>Notes in Trash are deleted after 7 days.</span>
      </div>

      {trash.length === 0 ? (
        <div className="trsh">
          <div id="tr">
            <Icon id="trash-icon" icon="bi:trash" />
            <p>No notes in Trash</p>
          </div>
        </div>
      ) : (
        <div className="cards">
          {trash.map((note) => (
            <NoteCard
              key={note._id}
              id={note._id}
              text={note.text}
              createdAt={note.createdAt}
              onRestore={onRestore}
              onDeleteForever={onDeleteForever}
            />
          ))}
        </div>
      )}
    </div>
  )
}