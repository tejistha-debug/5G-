import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "./lib/supabaseClient";
import Sidebar from "./components/Sidebar";
import TopNav from "./components/TopNav";
import Homepage from "./pages/HomePage";
import UsageAnalytics from "./pages/UsageAnalytics";
import AIInsights from "./pages/AIInsights";
import InventoryPlans from "./pages/InventoryPlans";
import CustomerIntelligence from "./pages/CustomerIntelligence";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [isDark, setIsDark] = useState(true);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleTheme = () => setIsDark((prev) => !prev);

  useEffect(() => {
    // Fetch session on initial load
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    // Listen for auth changes (login/logout)
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) navigate("/dashboard");
        else navigate("/login");
      }
    );

    return () => {
      listener.subscription?.unsubscribe();
    };
  }, [navigate]);

  // While checking session
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-[#BABF8F] text-xl">
        Checking session...
      </div>
    );
  }

  // Public routes (always accessible)
  if (!session && (location.pathname === "/login" || location.pathname === "/signup")) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    );
  }

  // Redirect unauthenticated users to login
  if (!session) {
    navigate("/login");
    return null;
  }

  // Authenticated: show dashboard layout
  return (
    <div
      className={`min-h-screen flex transition-colors duration-300 ${
        isDark ? "bg-[#0D1B2A] text-[#DEDED0]" : "bg-[#DEDED0] text-[#0D1B2A]"
      }`}
    >
      <div className="w-20 fixed left-0 top-0 h-full">
        <Sidebar isDark={isDark} />
      </div>

      <div className="flex flex-col flex-1 transition-all duration-300 ml-32">
        <TopNav isDark={isDark} toggleTheme={toggleTheme} />
        <main className="pt-6 pr-6">
          <Routes>
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Homepage isDark={isDark} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/usage"
              element={
                <ProtectedRoute>
                  <UsageAnalytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ai-insights"
              element={
                <ProtectedRoute>
                  <AIInsights />
                </ProtectedRoute>
              }
            />
            <Route
              path="/inventory"
              element={
                <ProtectedRoute>
                  <InventoryPlans />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers"
              element={
                <ProtectedRoute>
                  <CustomerIntelligence />
                </ProtectedRoute>
              }
            />
            <Route
              path="/services"
              element={
                <ProtectedRoute>
                  <Services isDark={isDark} />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;













