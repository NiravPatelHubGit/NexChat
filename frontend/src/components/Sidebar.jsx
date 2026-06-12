import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
    BellIcon,
    HomeIcon,
    UsersIcon,
    LogOutIcon,
    Search,
} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import StreamContext from "../context/StreamContext";
import ThemeSelector from "./ThemeSelector";
import { StreamChat } from "stream-chat";
import logo from "../assets/streamify.png";

const Sidebar = () => {
    const { userData, GetStreamToken, MyFriends, showSuccess } = useContext(StreamContext);

    const navigate = useNavigate();
    const location = useLocation();

    const [friends, setFriends] = useState([]);
    const [channels, setChannels] = useState([]);
    const [client, setClient] = useState(null);

    const formatTime = (date) => {
        if (!date) return "";
        return new Date(date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    useEffect(() => {
        if (!userData) return;

        const init = async () => {
            try {
                const data = await MyFriends();
                const friendsList = data?.userFriend?.friend || [];
                setFriends(friendsList);
                const streamClient = StreamChat.getInstance(
                    import.meta.env.VITE_STREAM_API_KEY
                );
                const tokenData = await GetStreamToken();
                if (!tokenData?.token) return;
                await streamClient.connectUser(
                    {
                        id: userData._id,
                        name: userData.name,
                        image: userData.profilePic,
                    },
                    tokenData.token
                );
                const result = await streamClient.queryChannels(
                    {
                        type: "messaging",
                        members: { $in: [userData._id] },
                    },
                    { last_message_at: -1 }
                );
                setClient(streamClient);
                setChannels(result);
            } catch (error) {
                console.log(error);
            }
        };

        init();
    }, [userData]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("streamToken");
        showSuccess("Logged Out")
        navigate("/login");
    };

    return (
        <div className="flex h-screen overflow-hidden bg-base-100">

            <div className="w-20 h-screen bg-base-200 flex flex-col justify-between items-center py-5 gap-4 shrink-0">
                <div className="bg-base-200 flex flex-col items-center py-5 gap-4 shrink-0">
                    <NavLink to="/" className="btn btn-circle btn-ghost">
                        <HomeIcon size={22} />
                    </NavLink>

                    <NavLink to="/friends" className="btn btn-circle btn-ghost">
                        <UsersIcon size={22} />
                    </NavLink>

                    <NavLink to="/notifications" className="btn btn-circle btn-ghost">
                        <BellIcon size={22} />
                    </NavLink>
                </div>
            </div>

            <div className="w-96 h-screen flex flex-col border-r border-base-500 shrink-0">
                <div className="p-5 shrink-0">
                    <div className="flex items-center gap-2 mb-6">
                        <img src={logo} alt="NexChat" className="w-14 h-14 rounded-full border-none shadow-lg ring-primary/30 object-contain" />
                        <div><h1 className="text-2xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                            NexChat
                        </h1>
                            <p className="text-xs opacity-60">
                                Connect • Chat • Learn
                            </p>
                        </div>
                    </div>

                    <div className="relative mt-4">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" size={18} />
                        <input type="text" placeholder="Search or start a new chat" className="w-full rounded-full bg-base-200 border border-base-300 py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto hide-scrollbar px-2 pb-2">
                    {[...friends]
                        .map((friend) => {
                            const channel = channels.find((ch) =>
                                Object.values(ch.state.members || {}).some(
                                    (m) => m.user?.id === friend._id
                                )
                            );

                            const lastMessage = channel?.state.messages?.at(-1);
                            const unread = channel?.countUnread?.() || 0;

                            return {
                                friend,
                                channel,
                                lastMessage,
                                unread,
                                lastTime: lastMessage?.created_at
                                    ? new Date(lastMessage.created_at).getTime()
                                    : 0,
                            };
                        })
                        .sort((a, b) => b.lastTime - a.lastTime)
                        .map(({ friend, lastMessage, unread }) => (
                            <NavLink key={friend._id} to={`/chat/${friend._id}`} className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 mb-1 ${location.pathname === `/chat/${friend._id}` ? "bg-primary/10 border border-primary/20 shadow-sm" : "hover:bg-base-200"}`}>
                                <div className="relative shrink-0">
                                    <div className="avatar">
                                        <div className="w-12 rounded-full">
                                            <img src={friend.profilePic} alt={friend.name} />
                                        </div>
                                    </div>
                                    <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-base-100 ${friend.isOnline ? "bg-green-500" : "bg-gray-400"}`} />
                                </div>
                                <div className="flex-1 min-w-0">

                                    <div className="flex justify-between items-center">
                                        <h2 className="font-semibold truncate max-w-42.5">
                                            {friend.name}
                                        </h2>

                                        <span className="text-[11px] text-base-content/50 whitespace-nowrap">
                                            {formatTime(lastMessage?.created_at)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between items-center mt-1 gap-2">
                                        <p className={`text-sm truncate ${lastMessage ? "text-base-content/70" : "text-base-content/40 italic"}`}>
                                            {lastMessage?.text || "Start chatting"}
                                        </p>

                                        {unread > 0 && (
                                            <span className="min-w-5 h-5 flex items-center justify-center rounded-full bg-primary text-primary-content text-[10px] font-semibold px-1">
                                                {unread}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </NavLink>
                        ))}
                </div>

                <div className="border-t px-4 py-2 flex justify-between items-center shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="avatar">
                            <NavLink to="/onboarding">
                                <div className="w-10 rounded-full">
                                    <img src={userData?.profilePic} alt={userData.name} />
                                </div>
                            </NavLink>
                        </div>

                        <div>
                            <h2 className="font-semibold">
                                {userData?.name}
                            </h2>
                            <p className="text-xs text-green-500">Online</p>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <ThemeSelector />
                        <button onClick={handleLogout} className="btn btn-circle btn-ghost">
                            <LogOutIcon size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;