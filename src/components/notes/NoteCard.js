import React from 'react';
import './NoteCard.css';

const NoteCard = ({ note, onEdit, onDelete, onStatusChange }) => {
  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="note-card">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <span className={getStatusClass(note.status)}>
          {note.status}
        </span>
      </div>

      <p className="note-content">{note.content}</p>

      <div className="note-meta">
        {note.category && (
          <span className="note-category">{note.category.name}</span>
        )}
        <span className="note-date">{formatDate(note.updatedAt)}</span>
      </div>

      <div className="note-actions">
        <select
          className="status-select"
          value={note.status}
          onChange={(e) => onStatusChange(note.id, e.target.value)}
        >
          <option value="new">New</option>
          <option value="todo">To Do</option>
          <option value="done">Done</option>
        </select>

        <button className="btn btn-secondary btn-sm" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(note.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
