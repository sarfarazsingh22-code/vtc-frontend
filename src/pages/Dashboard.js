import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotes } from '../hooks/useNotes';
import { useCategories } from '../hooks/useCategories';
import NoteForm from '../components/notes/NoteForm';
import NoteList from '../components/notes/NoteList';
import FilterBar from '../components/notes/FilterBar';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { categories } = useCategories();
  const {
    notes,
    loading,
    filters,
    setFilters,
    createNote,
    updateNote,
    deleteNote,
  } = useNotes(user?.id);

  const [editingNote, setEditingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleCreateNote = async (noteData) => {
    await createNote(noteData);
    setShowForm(false);
  };

  const handleUpdateNote = async (noteData) => {
    await updateNote(editingNote.id, noteData);
    setEditingNote(null);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(false);
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    await updateNote(id, { status: newStatus });
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>My Notes</h1>
            <p className="user-email">{user?.email}</p>
          </div>
          <div className="header-actions">
            <button
              className="btn btn-primary"
              onClick={() => {
                setShowForm(!showForm);
                setEditingNote(null);
              }}
            >
              {showForm ? 'Hide Form' : '+ New Note'}
            </button>
            <button className="btn btn-outline" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        {(showForm || editingNote) && (
          <NoteForm
            note={editingNote}
            categories={categories}
            onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
            onCancel={editingNote ? handleCancelEdit : () => setShowForm(false)}
          />
        )}

        <FilterBar
          filters={filters}
          categories={categories}
          onFilterChange={setFilters}
        />

        <NoteList
          notes={notes}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </div>
    </div>
  );
};

export default Dashboard;
