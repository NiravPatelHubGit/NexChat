import { useContext, useEffect } from 'react';
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";
import { useThemeStore } from "./pages/useThemeStore";

// import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import CallPage from "./pages/CallPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import OnboardingPage from "./pages/OnboardingPage.jsx";
import Layout from "./components/Layout.jsx"
import Friends from './pages/Friends.jsx';

function App() {
  const { theme } = useThemeStore();
  return (
    <>
      <Toaster toastOptions={{ duration: 3000 }} />
      <div data-theme={theme}>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout showSidebar={true}>
                  <Home />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Layout showSidebar={true}>
                  <NotificationsPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/call/:id"
            element={
              <ProtectedRoute>
                <Layout showSidebar={true}>
                  <CallPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/chat/:id"
            element={
              <ProtectedRoute>
                <Layout showSidebar={true}>
                  <ChatPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/friends"
            element={
              <ProtectedRoute>
                <Layout showSidebar={true}>
                  <Friends />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route path="/onboarding" element={<OnboardingPage />} />
        </Routes>
      </div>
    </>
  )
}

export default App
