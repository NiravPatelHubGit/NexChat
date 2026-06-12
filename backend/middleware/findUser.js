import jwt from "jsonwebtoken";
import User from "../model/User.js";

const isAuthenticated = async (req, res, next) => {
    // const token = req.cookies.jwt;
    const token = req.header("auth-token");
    if (!token) {
        return res.status(401).json("Unauthorised - No token provided.")
    }
    try{
        const jwtokens = jwt.verify(token, process.env.JWT_KEY);
        req.user = jwtokens.user;
        next();
    } catch (error) {
        console.error(error);
        return res.status(400).json("Internal Server Error");
    }
}

export default isAuthenticated;