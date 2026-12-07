import { useState } from "react"
import { Icon } from "@iconify/react";
import "./noteCard.css";

function NoteCard({ id, text, createdAt, onDelete, onRestore, onDeleteForever, isArchive, onArchive, onUnarchive, onEdit }) {
   const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(text);

  const saveEdit = () => {
    onEdit(id, draft);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(text);
    setIsEditing(false);
  };
  
  return (
    <div className="card" >
      <div className="input">
          {isEditing ? (
            <input
            className="put"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
            if (e.key === "Escape") cancelEdit();
            }}
           autoFocus
          />
          ) : (
         <p>{text}</p>
         )}


        {onEdit && !isEditing && (
        <Icon
          className="card-icon"
          icon="akar-icons:edit"
          width="20"
          height="20"
          title="Edit"
          onClick={() => setIsEditing(true)}
        />
      )}

      {isEditing && (
        <div className= "cross">
          <Icon className="card-icon" icon="mdi:check"
           width="20" height="20" 
           title="Save"
            onClick={saveEdit} />

          <Icon className="card-icon" icon="mdi:close"
           width="20" 
           height="20" 
           title="Cancel" 
           onClick={cancelEdit} />
        </div>
      )}
    </div>
      {createdAt && (
        <small className="card-date">
          {new Date(createdAt).toLocaleString()}
        </small>
      )}

      <div className="card-actions">
        
        {!isArchive && onArchive &&  (
           <Icon
           className="card-icon"
            icon="boxicons:archive-arrow-down" width="20" 
           height="20" 
           title="Archive"
           onClick={() => onArchive(id)}
           />
        )
        }
        {isArchive && (
           <Icon
           className="card-icon"
            icon="ic:outline-unarchive" 
            width="20" 
           height="20" 
           title="Unarchive"
           onClick={() => onUnarchive(id)}
           />
        )
        }
        {onDelete && (
          <Icon
            className="card-icon"
            icon="bi:trash"
            width="20"
            height="20"
            title="Delete"
            onClick={() => onDelete(id)}
          />
        )}

        {onRestore && (
          <Icon
            className="card-icon"
            icon="mdi:delete-restore"
            width="22"
            height="22"
            title="Restore"
            onClick={() => onRestore(id)}
          />
        )}

        {onDeleteForever && (
          <Icon
            className="card-icon"
            icon="mdi:delete-forever"
            width="22"
            height="22"
            title="Delete forever"
            onClick={() => onDeleteForever(id)}
          />
        )}
      </div>
    </div>
  );
}

export default NoteCard;