// Main Notes page component - refactored with smaller components
import { useState, useEffect } from 'react';
import ErrorMessage from '../components/notes/ErrorMessage';
import NoteForm from '../components/notes/NoteForm';
import NotesList from '../components/notes/NotesList';
import EditNoteModal from '../components/notes/EditNoteModal';
import { useNotes } from '../components/notes/useNotes';

function Notes() {
  const { notes, loading, error, fetchNotes, createNote, updateNote, deleteNote, setError } = useNotes();
  
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: '',
    content: ''
  });
  const [editingId, setEditingId] = useState(null);

  // Handle create note
  const handleCreateNote = async (e) => {
    e.preventDefault();
    const result = await createNote(formData);
    if (result.success) {
      setFormData({ title: '', content: '' });
    }
  };

  // Handle update note
  const handleUpdateNote = async (e) => {
    e.preventDefault();
    const result = await updateNote(editingId, editFormData);
    if (result.success) {
      setEditFormData({ title: '', content: '' });
      setEditingId(null);
      setIsEditModalOpen(false);
    }
  };

  // Handle delete note
  const handleDeleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }
    await deleteNote(id);
  };

  const startEdit = (note) => {
    setEditFormData({
      title: note.title,
      content: note.content
    });
    setEditingId(note.id);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditFormData({ title: '', content: '' });
    setEditingId(null);
    setIsEditModalOpen(false);
    setError('');
  };

  // Fetch notes on component mount
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Notes Application</h1>

      <ErrorMessage message={error} />

      <NoteForm
        formData={formData}
        onChange={setFormData}
        onSubmit={handleCreateNote}
        loading={loading}
      />

      <NotesList
        notes={notes}
        loading={loading}
        onEdit={startEdit}
        onDelete={handleDeleteNote}
        onRefresh={fetchNotes}
      />

      <EditNoteModal
        isOpen={isEditModalOpen}
        noteId={editingId}
        formData={editFormData}
        onChange={setEditFormData}
        onSubmit={handleUpdateNote}
        onClose={closeEditModal}
        loading={loading}
      />
    </div>
  );
}

export default Notes;
