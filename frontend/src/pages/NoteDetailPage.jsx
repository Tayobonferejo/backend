import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router";
import { ArrowLeftIcon, Loader2Icon, Trash2Icon } from "lucide-react";

const NoteDetailPage = () => {
    const [note, setNotes] = useState(null);
    const [loading, setloading ] = useState(true);
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();
     const { id } = useParams();

    useEffect(() => {
        const fetchNote = async() => {
            try {
                 const response = await axios.get(`http://localhost:5001/api/notes/${id}`);
                 setNotes(response.data);
                 console.log(response.data)
        }
        catch (error) {
            console.log("Error in fetching note", error);
            toast.error("Failed to fetch note");
        }
        finally {
            setloading(false);
        }
    };

        fetchNote();
    }, [id]);

    const handleDelete = async() => {
        if (!window.confirm("Are you sure want to delete this note? "))
            return;

        try {
            await axios.delete (`http://localhost:5001/api/notes/${id}`);
            toast.success("Note deleted");
            navigate("/");
        }
        catch (error) {
            console.log("Error deleting the note:" ,error);
            toast.error("failed to delete")
        }
    }

    const handleSave = async () => {
        if (!note.title.trim() || !note.content.trim()) {
            toast.error("Please add a title or content");
            return;
        }

        setSaving(true);

        try {
            await axios.put(`http://localhost:5001/api/notes/${id}`,note);
            toast.success("Note updated sucessfully");
            navigate("/");
        }

        catch (error) {
            console.log("Error saving the note:", error);
            toast.error("Failed to update note");
        }

        finally {
            setSaving(false)
        }
        
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <Loader2Icon className="animate-spin size-10" />
            </div>
        );
    }

    return <div className="min-h-screen bg-base-200">
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <Link to="/" className="btn btn-ghost">
                    <ArrowLeftIcon className="h-5 w-5"/>
                    Back to Notes
                    </Link>
                    <button onClick={handleDelete} className="btn btn-error btn-outline">
                        <Trash2Icon className="h-5 w-5" />
                        Delete Note
                    </button>
                </div>

            <div className="card bg-base-100">
                        <div className="card-body">
                            <h2 className="card-title text-2xl mb-4">Create New Note </h2>
                                <div className="form-control mb-4">
                                    <label className="form-control mb-4">
                                        <span className="label-text">Title</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Note Title"
                                        className="input input-bordered"
                                        value={note.title}
                                        onChange={(e) => setNotes({ ...note, title: e.target.value})}
                                    />
                                </div>
                                <div className="form-control mb-4">
                                    <label className="label">
                                        <span className="label-text">
                                            Content
                                        </span>
                                    </label>
                                    <textarea
                                        placeholder="write your note here..."
                                        className="textarea textarea-bordered h-32"
                                        value={note.content}
                                        onChange={(e) => setNotes({ ...note, content: e.target.value})}
                                    />
                                </div>
                                <div className="card-actions justify-end">
                                    <button type= "submit" className="btn btn-primary" disabled={saving} onClick={handleSave}>
                                        {loading ? "Updating..." : "Update Note"}
                                    </button>

                                </div>
                        </div>
                    </div>
            </div>
        </div>
    </div>
};

export default NoteDetailPage;