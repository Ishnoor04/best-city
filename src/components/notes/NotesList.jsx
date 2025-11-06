import NoteCard from './NoteCard';

function NotesList({ notes, loading, onEdit, onDelete, onRefresh }) {
  if (loading && notes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Loading notes...</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <p className="text-gray-500">No notes yet. Create your first note above!</p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-xl font-semibold">All Notes ({notes.length})</h2>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      <div className="space-y-4">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}

export default NotesList;

