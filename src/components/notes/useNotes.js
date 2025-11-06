import { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000/api/v1';

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`${API_BASE_URL}/notes`);
      setNotes(response.data.notes || []);
      console.log('Fetched notes:', response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch notes');
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (formData) => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.post(`${API_BASE_URL}/notes`, formData);
      console.log('Created note:', response.data);
      await fetchNotes();
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to create note';
      setError(errorMessage);
      console.error('Error creating note:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const updateNote = async (id, formData) => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.put(`${API_BASE_URL}/notes/${id}`, formData);
      console.log('Updated note:', response.data);
      await fetchNotes();
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update note';
      setError(errorMessage);
      console.error('Error updating note:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id) => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.delete(`${API_BASE_URL}/notes/${id}`);
      console.log('Deleted note:', response.data);
      await fetchNotes();
      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete note';
      setError(errorMessage);
      console.error('Error deleting note:', err);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  return {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    setError
  };
}

