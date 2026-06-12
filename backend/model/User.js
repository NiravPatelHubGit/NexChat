import mongoose from "mongoose"
const { Schema } = mongoose;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        enum: ["male", "female", "other"],
    },
    bio: {
        type: String,
        default: "",
    },
    profilePic: {
        type: String,
        default: "",
    },
    nativeLang: {
        type: String,
        default: "",
    },
    learningLang: {
        type: String,
        default: "",
    },
    location: {
        type: String,
        default: "",
    },
    isOnboarded: {
        type: Boolean,
        default: false,
    },
    friend: [{
        type: Schema.Types.ObjectId,
        ref: "User",
    }]
}, { timestamps: true })

const User = mongoose.model("User", UserSchema)
export default User;