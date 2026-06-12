import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import StreamContext from "../context/StreamContext";

import {
    Chat,
    Channel,
    ChannelHeader,
    MessageInput,
    MessageList,
    Thread,
    Window,
} from "stream-chat-react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";
import "stream-chat-react/dist/css/v2/index.css";

import ChatLoader from "../components/ChatLoader";
import CallButton from "../components/CallButton";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const ChatPage = () => {
    const { boardingData, GetStreamToken } = useContext(StreamContext);
    const { id: targetUserId } = useParams();
    const navigate = useNavigate();


    const [chatClient, setChatClient] = useState(null);
    const [channel, setChannel] = useState(null);
    const [loading, setLoading] = useState(true);

    const [tokenData, setTokenData] = useState(null);

    useEffect(() => {
        const fetchToken = async () => {
            try {
                const data = await GetStreamToken();
                setTokenData(data);
            } catch (error) {
                console.log(error);
            }
        };
        if (boardingData) {
            fetchToken();
        }
    }, [boardingData]);

    useEffect(() => {
        const initChat = async () => {
            if (!tokenData?.token || !boardingData) return;
            try {
                console.log("Initializing stream chat client...");
                const client = StreamChat.getInstance(STREAM_API_KEY);
                if (!client.userID) {
                    await client.connectUser(
                        {
                            id: boardingData._id,
                            name: boardingData.name,
                            image: boardingData.profilePic,
                        },
                        tokenData.token
                    );
                }
                else if (client.userID !== boardingData._id) {
                    await client.disconnectUser();
                    await client.connectUser(
                        {
                            id: boardingData._id,
                            name: boardingData.name,
                            image: boardingData.profilePic,
                        },
                        tokenData.token
                    );
                }
                const channelId = [boardingData._id, targetUserId].sort().join("-");
                const currChannel = client.channel("messaging", channelId, {
                    members: [boardingData._id, targetUserId],
                });
                await currChannel.watch();
                setChatClient(client);
                setChannel(currChannel);
            } catch (error) {
                console.error("Error initializing chat:", error);
                toast.error("Could not connect to chat. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        initChat();
    }, [tokenData, boardingData, targetUserId]);

    const handleVideoCall = async () => {
        if (!channel) return;
        const callId = channel.id;
        await channel.sendMessage({
            text: `📞 Join video call:\n${window.location.origin}/call/${callId}`,
        });
        navigate(`/call/${callId}`);
    };

    if (loading || !chatClient || !channel) return <ChatLoader />;

    return (
        <div className="h-full">
            <Chat client={chatClient}>
                <Channel channel={channel}>
                    <div className="w-full relative">
                        <div className="absolute right-4 z-50">
                            <CallButton handleVideoCall={handleVideoCall} />
                        </div>
                        <Window className="hide-scrollbar">
                            <div className="h-screen flex flex-col relative">
                                <div className="shrink-0">
                                    <ChannelHeader />
                                </div>

                                <div className="flex-1 overflow-y-auto hide-scrollbar">
                                    <MessageList />
                                </div>

                                <div className="shrink-0 border-t bg-base-100 py-0.5">
                                    <MessageInput focus />
                                </div>
                            </div>
                        </Window>
                    </div>
                    <Thread />
                </Channel>
            </Chat>
        </div>
    );
};
export default ChatPage;