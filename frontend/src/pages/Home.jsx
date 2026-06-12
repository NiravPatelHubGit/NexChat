import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { CheckCircleIcon, MapPinIcon, UserPlusIcon, UsersIcon } from "lucide-react";
import { getLanguageFlag } from "../components/FriendCard";
import StreamContext from "../context/StreamContext";

const Home = () => {
  const { RecommendUser, OutGoingFriendRequest, SendingFriendRequest } = useContext(StreamContext);

  const [recommendedUsers, setRecommendedUsers] = useState([]);
  const [outgoingFriendReqs, setOutgoingFriendReqs] = useState(new Set());

  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoadingUsers(true);
      const recommendRes = await RecommendUser();
      const outgoingRes = await OutGoingFriendRequest();
      setRecommendedUsers(recommendRes.recommendUserFriend || []);
      const ids = new Set(outgoingRes.outGoingReqs.map((req) => req.recipient._id));
      setOutgoingFriendReqs(ids);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleSendRequest = async (id) => {
    try {
      const res = await SendingFriendRequest(id);
      if (res.success) {
        await fetchData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const Capitalize = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="hero bg-base-200 rounded-3xl mb-10">
          <div className="hero-content text-center py-14">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-bold">
                🌍 Learn Languages Together
              </h1>
              <p className="py-5 text-base-content/70"> Find people around the world, make friends, practice conversations, and improve your language skills in real-time.</p>

              <NavLink to="/notifications" className="btn btn-primary">
                <UsersIcon className="size-5" />
                Friend Requests
              </NavLink>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Recommended Language Partners
          </h2>

          <p className="text-base-content/60 mt-2">
            Connect with learners who match your interests.
          </p>
        </div>

        {loadingUsers ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : recommendedUsers.length === 0 ? (
          <div className="card bg-base-200">
            <div className="card-body text-center py-12">
              <h2 className="text-xl font-semibold">
                No recommendations available
              </h2>

              <p className="text-base-content/60">
                Please check back later.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {recommendedUsers.map((user) => {
              const sent = outgoingFriendReqs.has(user._id);
              return (
                <div key={user._id} className="card bg-base-100 shadow-md hover:shadow-xl transition-all border border-base-300">
                  <div className="card-body">
                    <div className="flex items-center gap-4">
                      <div className="avatar">
                        <div className="w-16 rounded-full">
                          <img src={user.profilePic} alt={user.name} />
                        </div>
                      </div>

                      <div>
                        <h2 className="font-bold text-lg">
                          {user.name}
                        </h2>

                        {user.location && (
                          <p className="flex items-center gap-1 text-sm opacity-70 mt-1">
                            <MapPinIcon size={14} />
                            {user.location}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="badge badge-primary badge-outline">
                        {getLanguageFlag(user.nativeLang)}
                        Native •{" "}
                        {Capitalize(user.nativeLang)}
                      </span>
                      <span className="badge badge-secondary badge-outline">
                        {getLanguageFlag(
                          user.learningLang
                        )}
                        Learning •{" "}
                        {Capitalize(
                          user.learningLang
                        )}
                      </span>
                    </div>
                    {user.bio && (
                      <p className="text-sm opacity-70 mt-2 line-clamp-3">{user.bio}</p>
                    )}
                    <button onClick={() => handleSendRequest(user._id)} disabled={sent} className={`btn mt-4 w-full ${sent ? "btn-disabled" : "btn-primary"}`}>
                      {sent ? (
                        <>
                          <CheckCircleIcon size={18} />
                          Request Sent
                        </>
                      ) : (
                        <>
                          <UserPlusIcon size={18} />
                          Send Friend Request
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;