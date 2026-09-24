import { Route, Routes } from "react-router";

import HomePage from "./pages/HomePage"
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage"
import toast from "react-hot-toast";


const App = () => {
  return <div>
      <button onClick={() => toast.success("congrats")}  className="bg-red-500 text-white p-4 text-2xl">Click me</button>
     <Routes>
          <Route path="/" element= {<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/note/:id" element= {<NoteDetailPage />} />
     </Routes>
  </div>

}

export default App;

