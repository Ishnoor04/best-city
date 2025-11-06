function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-gray-800">{note.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
      <p className="text-gray-600 mb-3 whitespace-pre-wrap">{note.content}</p>
      <div className="text-xs text-gray-400">
        <p>Created: {new Date(note.createdAt).toLocaleString()}</p>
        {note.updatedAt !== note.createdAt && (
          <p>Updated: {new Date(note.updatedAt).toLocaleString()}</p>
        )}
      </div>
    </div>
  );
}

export default NoteCard;

