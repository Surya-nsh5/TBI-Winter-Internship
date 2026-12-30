import { useState } from "react";

interface TaskCardProps {
  id: string;
  title: string;
  done: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
}

export function TaskCard({
  id,
  title,
  done,
  onToggle,
  onDelete,
  onEdit,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== title) {
      onEdit(id, trimmed);
    } else {
      setDraft(title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setDraft(title);
      setIsEditing(false);
    }
  };

  return (
    <li className={done ? "card done" : "card"}>
      <label className="card-left">
        <input
          type="checkbox"
          checked={done}
          onChange={() => onToggle(id)}
        />
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span
            className="card-title"
            onDoubleClick={() => {
              setDraft(title);
              setIsEditing(true);
            }}
            title="Double-click to edit"
          >
            {title}
          </span>
        )}
      </label>

      <div className="card-actions">
        {!isEditing && (
          <button
            type="button"
            className="action-btn edit-btn"
            onClick={() => {
              setDraft(title);
              setIsEditing(true);
            }}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="action-btn delete-btn"
          onClick={() => onDelete(id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
