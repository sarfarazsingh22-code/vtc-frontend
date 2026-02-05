import React from 'react';
import NoteCard from './NoteCard';
import './NoteList.css';

const NoteList = ({ notes, loading, onEdit, onDelete, onStatusChange }) => {
  if (loading) {
    return <div className="note-list-message">Loading notes...</div>;
  }

  if (notes.length === 0) {
    return (
      <div className="note-list-message">
        <p>No notes found.</p>
        <p className="subtitle">Create your first note to get started!</p>
      </div>
    );
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default NoteList;
