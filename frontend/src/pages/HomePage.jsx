import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUI"
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NotesNotFound";

import axios from "axios";
import toast from "react-hot-toast";

const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect( () => {
        const fetchNotes = async () => {
            try {
                // const response = await fetch("http://localhost:5001/notes");
                const response = await axios.get("http://localhost:5001/api/notes");
                setNotes(response.data);

                // const data = await response.json();
                console.log(response.data);
            }
            catch (error) {
                console.log("Error fetching notes");
                console.log(error)
                console.log("Status code:", error.response?.status);
                if(error.response?.status === 429) {
                    setIsRateLimited(true)
                }

                else {
                    toast.error("Failed to load notes")
                }
            }
            finally {
                setLoading(false);
            }
        };
           fetchNotes();
    }, []);

    useEffect(() => {
    console.log("isRateLimited changed:", isRateLimited);
}, [isRateLimited]);

    return <div className="min-h-screen">
            <Navbar />
            {isRateLimited && <RateLimitedUI />}
            {/* <div className="max-w-7xl mx-auto p-4 nt-6">
                {loading && <div className="text-center text-primary py-10">
                    loading notes...
                    </div>}
                    {notes.length === 0 && !isRateLimited && <NotesNotFound />}

                    {
                        notes.length > 0 && !isRateLimited && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {notes.map((note) => (
                                    <div key={note._id}>
                                        <NoteCard note={note} setNotes={setNotes }/>
                                    </div>
                                ))}
                            </div>
                        )

                    }
            </div>  */}

            <div className="max-w-7xl mx-auto p-4 mt-6">
                {loading && (
                    <div className="text-center text-primary py-10">
                        Loading notes...
                    </div>
                )}

                {!loading && !isRateLimited && notes.length === 0 && (
                    <NotesNotFound />
                )}

                {!loading && !isRateLimited && notes.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {notes.map((note) => (
                            <div key={note._id}>
                                <NoteCard
                                    note={note}
                                    setNotes={setNotes}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
};

export default HomePage;