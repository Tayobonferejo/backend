
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/ratelimiter.js";


import express, { request, response } from "express"; 
import dotenv from "dotenv"; 
import cors from "cors"

dotenv.config();

const app = express();
const PORT = process.env.PORT

connectDB();

// middleware
app.use(cors());
app.use(express.json());
app.use(rateLimiter);
app.use((request,response,next) => {
    console.log(`Req method is ${request.method} & Req URL is ${request.url}`);
    next();
})

app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
    console.log("Server Started started on PORT: 5001")
});
