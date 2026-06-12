import { useContext, useEffect, useState } from "react";
import { MessageCircleIcon, MapPinIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router-dom";
import StreamContext from "../context/StreamContext";
import NoFriendsFound from "../components/NoFriendsFound";

const Friends = () => {
    const { MyFriends } = useContext(StreamContext);

    const [friends, setFriends] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFriends = async () => {
            try {
                const data = await MyFriends();

                if (data.success) {
                    // adjust according to your backend response
                    setFriends(data.userFriend?.friend || []);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchFriends();
    }, []);

    const capitalize = (str) => {
        if (!str) return "";
        return str.charAt(0).toUpperCase() + str.slice(1);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[80vh]">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="flex items-center gap-3 mb-8">
                <UsersIcon className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold">My Friends</h1>
            </div>

            {friends.length === 0 ? (
                <NoFriendsFound/>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {friends.map((friend) => (
                        <div
                            key={friend._id}
                            className="card bg-base-200 shadow-md hover:shadow-xl transition-all duration-300"
                        >
                            <div className="card-body">
                                <div className="flex items-center gap-4">
                                    <div className="avatar">
                                        <div className="w-16 rounded-full">
                                            <img
                                                src={friend.profilePic}
                                                alt={friend.name}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className="font-bold text-lg">
                                            {friend.name}
                                        </h2>

                                        {friend.location && (
                                            <p className="flex items-center gap-1 text-sm text-base-content/70">
                                                <MapPinIcon size={14} />
                                                {friend.location}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {friend.bio && (
                                    <p className="text-sm mt-3 text-base-content/70">
                                        {friend.bio}
                                    </p>
                                )}

                                <div className="flex flex-wrap gap-2 mt-3">
                                    <span className="badge badge-primary">
                                        Native:{" "}
                                        {capitalize(friend.nativeLang)}
                                    </span>

                                    <span className="badge badge-outline">
                                        Learning:{" "}
                                        {capitalize(friend.learningLang)}
                                    </span>
                                </div>

                                <div className="card-actions mt-5">
                                    <Link
                                        to={`/chat/${friend._id}`}
                                        className="btn btn-primary w-full"
                                    >
                                        <MessageCircleIcon size={18} />
                                        Chat
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Friends;