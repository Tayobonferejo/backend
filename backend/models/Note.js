import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    
    {
        title: {
            type: "string",
            require: true,
        },
        content: {
            type: "string",
            require: true,
        },
    },

    {timestamps: true}
);

const Note = mongoose.model("Note", noteSchema);

export default Note