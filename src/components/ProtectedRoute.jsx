import React from "react";
import { Navigate } from "react-router-dom";
import { useSession } from "../hooks/useSession";

export default function ProtectedRoute({ children }) {
  const { session, loading } = useSession();

  if (loading) return <div className="text-center mt-10">Checking session...</div>;

  // If still no session after loading, go to login
  if (!session) return <Navigate to="/login" replace />;

  return children;
}

