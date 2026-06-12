import express from "express";
import User from "../model/User.js"
import {body, validationResult} from "express-validator"
import FriendRequest from "../model/Friend.js"
import findUser from "../middleware/findUser.js"

const router = express.Router();
router.use(express.json());

router.get("/recommenduser", findUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const currentUser = await User.findById(req.user.id);
        const recommendUserFriend = await User.find({
            $and: [
                { _id: { $ne: req.user.id } },
                { _id: { $nin: currentUser.friend } },
                { isOnboarded: true },
            ],
            isOnboarded: true,
        })
        res.status(200).json({ success: true, recommendUserFriend })
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
})

router.get("/getmyfriend", findUser, async (req, res) => {
    try {
        const userFriend = await User.findById(req.user.id)
            .select("friend")
            .populate("friend")
        res.status(200).json({ success: true, userFriend })
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server error" })
    }
})

router.post("/sendrequest/:id", findUser, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id
        if (userId.toString() === id.toString()) {
            return res.status(400).json({ success: false, message: "You can't send friend request to yourself" })
        }
        const recipient = await User.findById(id);
        if (!recipient) {
            return res.status(400).json({ success: false, message: "Recipient not found" });
        }

        if (recipient.friend.some(f => f.toString() === userId.toString())) {
            return res.status(400).json({ success: false, message: "You are already friends with this user" });
        }

        const existingUserRequest = await FriendRequest.findOne({
            $or: [
                { sender: userId, recipient: id },
                { sender: id, recipient: userId },
            ],
        })
        if (existingUserRequest) {
            return res.status(400).json({ success: false, message: "A friend request already exists between you and this user" });
        }
        const sendRequest = await FriendRequest.create({
            sender: userId,
            recipient: id
        })
        res.status(201).json({ success: true, sendRequest });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
})

router.put("/acceptrequest/:id", findUser, async (req, res) => {
    try {
        const { id } = req.params;
        const friendRequest = await FriendRequest.findById(id);
        if (!friendRequest) {
            return res.status(404).json({ success: false, message: "Friend request not found" });
        }
        if (friendRequest.recipient.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }
        friendRequest.status = "accepted";
        await friendRequest.save();
        console.log(friendRequest.sender)
        console.log(friendRequest.recipient)
        await User.findByIdAndUpdate(friendRequest.sender, {
            $addToSet: { friend: friendRequest.recipient },
        })
        await User.findByIdAndUpdate(friendRequest.recipient, {
            $addToSet: { friend: friendRequest.sender },
        })
        res.status(200).json({ success: true, message: "Friend request accepted" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
})

router.get("/getfriendrequest", findUser, async (req, res) => {
    try {
        const incomingReqs = await FriendRequest.find({
            recipient: req.user.id,
            status: "pending",
        }).populate("sender");

        const acceptedReqs = await FriendRequest.find({
            sender: req.user.id,
            status: "accepted",
        }).populate("recipient");

        res.status(200).json({ success: true, incomingReqs, acceptedReqs });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
})

router.get("/getoutgoingFriendReqs", findUser, async (req, res) => {
    try {
        const outGoingReqs = await FriendRequest.find({
            sender: req.user.id,
            status: "pending",
        }).populate("recipient");

        res.status(200).json({ success: true, outGoingReqs });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
});

export default router;