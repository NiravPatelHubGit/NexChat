import React, { useState, useEffect, Children } from "react";
import StreamContext from "./StreamContext";
import api from "../libs/api";
import toast from "react-hot-toast";

function Context(props) {
    const [userData, setUserData] = useState(null);
    const [boardingData, setBoardingData] = useState(null);
    const signUp = async (signupData) => {
        try {
            const res = await api.post("/auth/createuser", signupData);
            return res.data;
        } catch (error) {
            return error.response?.data || { success: false };
        }
    };

    const logIn = async (loginData) => {
        try {
            const res = await api.post("/auth/login", loginData);

            if (res.data.success) {
                localStorage.setItem("token", res.data.token);
                setUserData(res.data.user);
                setBoardingData(res.data.user);
            }

            return res.data;
        } catch (error) {
            return error.response?.data || { success: false };
        }
    };

    const getUser = async () => {
        try {
            const res = await api.get("/auth/getuser", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            setUserData(res.data.user);
            setBoardingData(res.data.user);

            return res.data;
        } catch (error) {
            return error.response?.data || { success: false };
        }
    };

    const getAllUsers = async () => {
        try {
            const res = await api.get("/user/all", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            return error.response?.data || { success: false };
        }
    };

    const OnBoarding = async (data) => {
        try {
            const res = await api.post("/auth/onboarding", data, {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            setBoardingData(res.data.Updated);

            return res.data;
        } catch (error) {
            return error.response?.data || { success: false };
        }
    };

    const RecommendUser = async () => {
        try {
            const res = await api.get("/user/recommenduser", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch recommendations"
            );
            return error.response?.data || { success: false };
        }
    };

    const MyFriends = async () => {
        try {
            const res = await api.get("/user/getmyfriend", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch friends");
            return error.response?.data || { success: false };
        }
    };

    const SendingFriendRequest = async (id) => {
        try {
            const res = await api.post(`/user/sendrequest/${id}`, {}, {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to send friend request"
            );
            return error.response?.data || { success: false };
        }
    };

    const AcceptingFriendRequest = async (id) => {
        try {
            const res = await api.put(`/user/acceptrequest/${id}`, {}, {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to accept friend request"
            );
            return error.response?.data || { success: false };
        }
    };

    const FetchFriendRequest = async () => {
        try {
            const res = await api.get("/user/getfriendrequest", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch friend requests"
            );
            return error.response?.data || { success: false };
        }
    };

    const OutGoingFriendRequest = async () => {
        try {
            const res = await api.get("/user/getoutgoingFriendReqs", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to fetch outgoing requests"
            );
            return error.response?.data || { success: false };
        }
    };

    const GetStreamToken = async () => {
        try {
            const res = await api.get("/chat/token", {
                headers: {
                    "auth-token": localStorage.getItem("token"),
                },
            });

            return res.data;
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to get Stream token"
            );
            return error.response?.data || { success: false };
        }
    };

    const showSuccess = (message) => {
        toast.success(message);
    }

    const showError = (message) => {
        toast.error(message);
    }

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            getUser();
            MyFriends();
        }
    }, []);

    return (
        <StreamContext.Provider value={{ signUp, logIn, getUser, getAllUsers, userData, boardingData, OnBoarding, RecommendUser, MyFriends, SendingFriendRequest, AcceptingFriendRequest, FetchFriendRequest, OutGoingFriendRequest, GetStreamToken, showSuccess, showError }}>
            {props.children}
        </StreamContext.Provider>
    );
}

export default Context
