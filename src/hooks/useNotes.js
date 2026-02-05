import { useState, useEffect, useCallback } from 'react';
import { noteAPI } from '../services/api';

export const useNotes = (userId) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    categoryId: '',
  });

  const fetchNotes = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    setError(null);

    try {
      const params = { userId, ...filters };
      const data = await noteAPI.list(params);
      setNotes(data.notes || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId, filters]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const createNote = async (noteData) => {
    try {
      const data = await noteAPI.create({ ...noteData, userId });
      setNotes((prev) => [data.note, ...prev]);
      return data;
    } catch (err) {
      throw err;
    }
  };

  const updateNote = async (id, noteData) => {
    try {
      const data = await noteAPI.update(id, noteData);
      setNotes((prev) =>
        prev.map((note) => (note.id === id ? data.note : note))
      );
      return data;
    } catch (err) {
      throw err;
    }
  };

  const deleteNote = async (id) => {
    try {
      await noteAPI.delete(id);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      throw err;
    }
  };

  return {
    notes,
    loading,
    error,
    filters,
    setFilters,
    createNote,
    updateNote,
    deleteNote,
    refreshNotes: fetchNotes,
  };
};
