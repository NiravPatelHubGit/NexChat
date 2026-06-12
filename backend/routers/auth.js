import express from "express";
import bcrypt from "bcryptjs";
import { body, validationResult } from "express-validator";
import User from "../model/User.js"
import jwt from "jsonwebtoken"
import "dotenv/config"
import findUser from "../middleware/findUser.js"
import { upsertStreamUser } from "../stream.js";

const jwt_key = process.env.JWT_KEY
const router = express.Router();

// Route 1: post("/api/auth/createuser") creating user
router.post("/createuser", [
    body("name", "Enter the valid name").notEmpty(),
    body("email", "Enter the valid email").isEmail(),
    body("password", "Password must be atleast of 8 character").isLength({ min: 8 }),
], async (req, res) => {
    const result = validationResult(req)
    if (!result.isEmpty()) {
        return res.status(400).json({ success: false, message: result.array() })
    }
    try {
        const { name, email, password } = req.body;
        const exisitingUser = await User.findOne({ email })
        if (exisitingUser) {
            return res.status(400).json({ success: false, message: "Email Already exists!" })
        }
        let indx = Math.floor(Math.random() * 100 + 1)
        const profilePicture = `https://avatarapi.runflare.run/public/${indx}`;
        let success = false;
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const user = await User.create({
            name: name,
            email: email,
            password: hashedPassword,
            profilePic: profilePicture,
        })
        const data = {
            user: {
                id: user.id
            }
        }

        try {
            await upsertStreamUser({
                id: user.id.toString(),
                name: user.name,
            })
            console.log(`Stream User created for ${user.name}`);
        } catch (error) {
            console.error("Error in Creating Stream User", error);
        }

        const jwtoken = jwt.sign(data, jwt_key)
        res.cookie("token", jwtoken, {
            httpOnly: true,
            sameSite: "Strict",
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000
        })
        res.status(201).json({ token: jwtoken, success: true, message: "Account created successfully" })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Invalid Credentials" });
    }
})

// Route : 2 post("/api/auth/login") login
router.post("/login", [
    body("email", "Invalid Email address").isEmail(),
    body("password", "Invalid Password").isLength({ min: 8 }),
], async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        return res.status(401).json({ error: result.array() })
    }
    try {
        let success = false;
        const user = await User.findOne({ email: req.body.email })
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid Email or Password" });
        }
        const passwordCompare = await bcrypt.compare(req.body.password, user.password)
        if (!passwordCompare) {
            return res.status(401).json({ success: false, message: "Invalid Email or Password" });
        }
        const data = {
            user: {
                id: user._id,
            }
        }

        const token = jwt.sign(data, jwt_key)

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "Strict",
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000,
        })

        res.status(201).json({ token: token, success: true, user: user, message: "Login Successfully" })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: "Invalid Credentials" });
    }
})

router.get("/getuser", findUser, async (req, res) => {
    try {
        let success = false;
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(401).json({ success: false, message: "Enter the valid Credential" });
        }
        res.status(200).json({ user, success: true });
    } catch (error) {
        console.error(error);
        res.status(400).json("Internal Server Error");
    }
})

router.get("/getuser/all", findUser, async (req, res) => {
    try {
        let success = false;
        const users = await User.find({
            _id: { $ne: req.user.id },
            isOnboarded: true,
        }).select("-password");

        res.status(200).json({ users, success: true });
    } catch (error) {
        console.error(error);
        res.status(400).json("Internal Server Error");
    }
})

// post : onboarding 
router.post("/onboarding", findUser, async (req, res) => {
    try {
        const { name, bio, nativeLang, learningLang, gender, location, profilePic } = req.body;
        if (!name || !bio || !gender || !nativeLang || !learningLang || !location) {
            return res.status(400).json({
                message: "All field are required",
                messageList: [
                    !name && "name",
                    !bio && "bio",
                    !nativeLang && "native language",
                    !learningLang && "learning language",
                    !gender && "gender",
                    !location && "location",
                ].filter(Boolean),
            });
        }

        const UpdatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { name, bio, nativeLang, learningLang, gender, location, profilePic, isOnboarded: true },
            { new: true },
        ).select("-password");
        if (!UpdatedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        try {
            await upsertStreamUser({
                id: UpdatedUser.id.toString(),
                name: UpdatedUser.name,
                image: UpdatedUser.profilePic || "",
            })
            console.log(`Stream user updated after onboarding ${UpdatedUser.name}`);
        } catch (error) {
            console.error(error.message);
            return res.status(400).json({ success: false, message: "Unable to Update user" });
        }
        res.status(200).json({ success: true, Updated: UpdatedUser, message: "Profile onboarded successfully" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
})

export default router;