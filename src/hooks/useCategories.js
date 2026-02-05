import { useState, useEffect } from 'react';
import { categoryAPI } from '../services/api';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await categoryAPI.list();
      setCategories(data.categories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const createCategory = async (name) => {
    try {
      const data = await categoryAPI.create(name);
      setCategories((prev) => [...prev, data.category]);
      return data;
    } catch (err) {
      throw err;
    }
  };

  return {
    categories,
    loading,
    error,
    createCategory,
    refreshCategories: fetchCategories,
  };
};
