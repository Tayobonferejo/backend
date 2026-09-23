import Note from "/home/dev/Desktop/noteapp/backend/models/Note.js"


export async function getAllNotes (request, response) {
    try {
        const notes = await Note.find().sort({createdAt:-1});
        response.status(200).json(notes)
    }
    catch (error)
    {
        console.error("Error in get getAllNotes controller", error);
        response.status(500).json({message: "internal server error"});
    }
}

export async function createNotes (request, response) {
    try {
        const {title, content} = request.body
        const note = new Note({title, content})
        const saveNote = await note.save();
        response.status(201).json(saveNote);
    }
    catch (error) {
        console.error("Error in createdNote controller", error);
        response.status(500).json({message: "interval server error"})
    }
}

export async function updateNote(request, response) {
    try {
        const {title, content} = request.body
        const updatedNote = await Note.findByIdAndUpdate(request.params.id, {title,content},{new: true,});

        if(!updateNote)return response.status(404).json({message: "Note not found" });
        response.status(200).json(updateNote)
    }
    catch (error) {
        console.error("Error in createdNote controller", error);
        response.status(500).json({message: "interval server error"})
    }
}

export async function getNoteById(request, response) {
    try {
        const note = await Note.findById(request.params.id)
        if(!note) return response.status(404).json({message: "note not found!"});
        response.json(note);
    }

    catch (error){
        console.error("Error in getAllNotes controller", error);
        response.status(500).json({message: "interval server error"});
    }
}

export async function deleteNote(request, response) {
    try {
        const deletedNote = await Note.findByIdAndDelete(request.params.id)
        if(!deleteNote) return request.status(404).json({message: "Note not found"});
        response.status(200).json({message: "Note deleted successfully"})
    }
    catch (error) {
        console.error("Error in deleteNote controller", error);
        Response.status(500).json({message: "interval server error"});
    }
}
