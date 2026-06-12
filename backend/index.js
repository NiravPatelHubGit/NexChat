import express from "express"
import "dotenv/config"
import { mongo } from "./db.js"
mongo();
import cors from "cors"
import cookieParser from "cookie-parser";
import path from "path";

import auth from "./routers/auth.js"
import chat from "./routers/chat.js"
import user from "./routers/user.js"

const app = express();
const PORT = process.env.PORT;

const __dirname = path.resolve();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);
app.use(express.json())

app.use(cookieParser())

app.use("/api/auth", auth);
app.use("/api/chat", chat);
app.use("/api/user", user);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
    });
}

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})