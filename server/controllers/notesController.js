// In-memory storage for notes
let notes = [];
let nextId = 1;

// Create a new note
exports.createNote = (req, res) => {
    try {
        console.log(req.body);
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: 'Title and content are required'
            });
        }

        const note = {
            id: nextId++,
            title,
            content,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        notes.push(note);

        res.status(201).json({
            success: true,
            note
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all notes
exports.getAllNotes = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            notes,
            count: notes.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get a specific note by ID
exports.getNoteById = (req, res) => {
    try {
        const noteId = parseInt(req.params.id);
        const note = notes.find(n => n.id === noteId);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        res.status(200).json({
            success: true,
            note
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update a note
exports.updateNote = (req, res) => {
    try {
        const noteId = parseInt(req.params.id);
        const noteIndex = notes.findIndex(n => n.id === noteId);

        if (noteIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        const { title, content } = req.body;

        if (title !== undefined) {
            notes[noteIndex].title = title;
        }
        if (content !== undefined) {
            notes[noteIndex].content = content;
        }
        notes[noteIndex].updatedAt = new Date().toISOString();

        res.status(200).json({
            success: true,
            note: notes[noteIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a note
exports.deleteNote = (req, res) => {
    try {
        const noteId = parseInt(req.params.id);
        const noteIndex = notes.findIndex(n => n.id === noteId);

        if (noteIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            });
        }

        const deletedNote = notes.splice(noteIndex, 1)[0];

        res.status(200).json({
            success: true,
            message: 'Note deleted successfully',
            note: deletedNote
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

