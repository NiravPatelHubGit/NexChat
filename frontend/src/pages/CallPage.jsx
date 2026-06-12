import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StreamContext from "../context/StreamContext";

import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  CallControls,
  SpeakerLayout,
  StreamTheme,
  CallingState,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";

import "@stream-io/video-react-sdk/dist/css/styles.css";

import toast from "react-hot-toast";
import PageLoader from "../components/PageLoader";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const CallPage = () => {
  const { boardingData, GetStreamToken } = useContext(StreamContext);

  const { id: callId } = useParams();

  const [tokenData, setTokenData] = useState(null);
  const [client, setClient] = useState(null);
  const [call, setCall] = useState(null);
  const [loading, setLoading] = useState(true);

  // -------------------------
  // GET TOKEN
  // -------------------------

  useEffect(() => {
    if (!boardingData) return;

    const fetchToken = async () => {
      try {
        const res = await GetStreamToken();
        setTokenData(res);
      } catch (err) {
        console.log(err);
      }
    };

    fetchToken();
  }, [boardingData]);

  useEffect(() => {
    if (!boardingData || !tokenData?.token || !callId) return;

    let isMounted = true;

    const init = async () => {
      try {
        const videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY,
          user: {
            id: boardingData._id,
            name: boardingData.name,
            image: boardingData.profilePic,
          },
          token: tokenData.token,
        });

        const callInstance = videoClient.call("default", callId);

        await callInstance.join({
          create: true,
        });

        if (!isMounted) {
          await callInstance.leave();
          await videoClient.disconnectUser();
          return;
        }

        setClient(videoClient);
        setCall(callInstance);
      } catch (err) {
        console.log(err);
        toast.error("Unable to join call");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    init();

    return () => {
      isMounted = false;
    };
  }, [boardingData, tokenData, callId]);

  useEffect(() => {
    return () => {
      const cleanup = async () => {
        try {
          if (call) {
            await call.leave();
          }

          if (client) {
            await client.disconnectUser();
          }
        } catch (err) {
          console.log(err);
        }
      };

      cleanup();
    };
  }, [call, client]);

  if (loading) {
    return <PageLoader />;
  }

  if (!client || !call) {
    return (
      <div className="flex h-screen items-center justify-center">
        Failed to connect.
      </div>
    );
  }

  return (
    <div className="h-screen">
      <StreamVideo client={client}>
        <StreamCall call={call}>
          <CallContent />
        </StreamCall>
      </StreamVideo>
    </div>
  );
};

const CallContent = () => {
  const navigate = useNavigate();

  const { useCallCallingState } = useCallStateHooks();

  const callingState = useCallCallingState();

  useEffect(() => {
    if (callingState === CallingState.LEFT) {
      navigate("/");
    }
  }, [callingState, navigate]);

  return (
    <StreamTheme>
      <div className="h-screen flex flex-col">
        <div className="flex-1">
          <SpeakerLayout />
        </div>

        <div className="pb-6">
          <CallControls />
        </div>
      </div>
    </StreamTheme>
  );
};

export default CallPage;