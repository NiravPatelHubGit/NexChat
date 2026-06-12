import { StreamChat } from "stream-chat";
import "dotenv/config";

const streamApi = process.env.STREAM_API_KEY;
const streamSecretKey = process.env.STREAM_API_SECRET;

if (!streamApi || !streamSecretKey) {
    console.error("Stream Api key or secret is Missing");
}

const streamClient = StreamChat.getInstance(streamApi, streamSecretKey);

export const upsertStreamUser = async (userData) => {
    try {
        console.log("User payload to Stream:", JSON.stringify(userData));
        await streamClient.upsertUsers([userData]);
        return userData;
    } catch (error) {
        console.error("Error in Upserting the user : ", error);
    }
}

export const geneStreamToken = (userId) => {
    try {
        const userIdStr = userId.toString();
        return streamClient.createToken(userIdStr);
    } catch (error) {
        console.error("Error generating Stream token:", error);
    }
}