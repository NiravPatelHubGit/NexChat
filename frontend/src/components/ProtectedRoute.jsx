import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import StreamContext from "../context/StreamContext"
import PageLoader from "./PageLoader";

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    const { userData } = useContext(StreamContext)

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (!userData) {
        return <div><PageLoader /></div>;
    }

    if (userData && !userData.isOnboarded) {
        return <Navigate to="/onboarding" replace />;
    }

    return children;
};

export default ProtectedRoute;