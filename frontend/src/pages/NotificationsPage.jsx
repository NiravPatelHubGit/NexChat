import { useContext, useEffect, useState } from "react";
import {
  BellIcon,
  ClockIcon,
  MessageSquareIcon,
  UserCheckIcon,
} from "lucide-react";

import NoNotificationsFound from "../components/NoNotificationsFound";
import StreamContext from "../context/StreamContext";

const NotificationsPage = () => {
  const {
    AcceptingFriendRequest,
    FetchFriendRequest,
    showSuccess,
    showError,
  } = useContext(StreamContext);

  const [friendRequests, setFriendRequests] = useState({
    incomingReqs: [],
    acceptedReqs: [],
  });

  const [isLoading, setIsLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      setIsLoading(true);

      const data = await FetchFriendRequest();

      if (data.success) {
        setFriendRequests(data);
      }
    } catch (error) {
      console.log(error);
      showError("Failed to fetch friend requests");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAcceptRequest = async (id) => {
    try {
      const data = await AcceptingFriendRequest(id);
      if (data.success) {
        showSuccess(data.message);
        fetchRequests();
      } else {
        showError(data.message);
      }
    } catch (error) {
      console.log(error);
      showError("Something went wrong");
    }
  };

  const incomingRequests = friendRequests.incomingReqs || [];
  const acceptedRequests = friendRequests.acceptedReqs || [];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-4xl space-y-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
          Notifications
        </h1>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <>
            {incomingRequests.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <UserCheckIcon className="h-5 w-5 text-primary" />
                  Friend Requests
                  <span className="badge badge-primary">
                    {incomingRequests.length}
                  </span>
                </h2>

                <div className="space-y-3">
                  {incomingRequests.map((request) => (
                    <div key={request._id} className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="card-body p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="avatar w-14 h-14 rounded-full">
                              <img src={request.sender.profilePic} alt={request.sender.name} />
                            </div>

                            <div>
                              <h3 className="font-semibold">
                                {request.sender.name}
                              </h3>

                              <div className="flex flex-wrap gap-1.5 mt-1">
                                <span className="badge badge-secondary badge-sm">
                                  Native: {request.sender.nativeLang}
                                </span>

                                <span className="badge badge-outline badge-sm">
                                  Learning: {request.sender.learningLang}
                                </span>
                              </div>
                            </div>
                          </div>

                          <button className="btn btn-primary btn-sm" onClick={() => handleAcceptRequest(request._id)}>
                            Accept
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {acceptedRequests.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <BellIcon className="h-5 w-5 text-success" />
                  New Connections
                </h2>

                <div className="space-y-3">
                  {acceptedRequests.map((notification) => (
                    <div key={notification._id} className="card bg-base-200 shadow-sm">
                      <div className="card-body p-4">
                        <div className="flex items-start gap-3">
                          <div className="avatar size-10 rounded-full">
                            <img src={notification.recipient.profilePic} alt={notification.recipient.name} />
                          </div>

                          <div className="flex-1">
                            <h3 className="font-semibold">
                              {notification.recipient.name}
                            </h3>

                            <p className="text-sm my-1">
                              {notification.recipient.name} accepted your
                              friend request
                            </p>

                            <p className="text-xs flex items-center opacity-70">
                              <ClockIcon className="h-3 w-3 mr-1" />
                              Recently
                            </p>
                          </div>

                          <div className="badge badge-success">
                            <MessageSquareIcon className="h-3 w-3 mr-1" />
                            New Friend
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {incomingRequests.length === 0 &&
              acceptedRequests.length === 0 && (
                <NoNotificationsFound />
              )}
          </>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;