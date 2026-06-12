import mongoose from "mongoose";
import express from "express";
import { body, validationResult } from "express-validator"
import User from "../model/User.js"
import FriendRequest from "../model/Friend.js"
import jwt from "jsonwebtoken"
import cors from "cors"
import "dotenv/config"
import findUser from "../middleware/findUser.js"
import { upsertStreamUser } from "../stream.js";
import { geneStreamToken } from "../stream.js";

const router = express.Router();
router.use(express.json());

router.get("/token", findUser, (req, res) => {
    try {
        const token = geneStreamToken(req.user.id);
        res.status(200).json({ success: true, token });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
});

export default router;