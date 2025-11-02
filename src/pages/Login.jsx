import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else if (data?.user?.email_confirmed_at) {
      navigate("/dashboard"); // or "/" if you want homepage
    } else {
      setError("Please verify your email before logging in.");
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0D1B2A] text-[#DEDED0]">
      <div className="w-full max-w-md bg-[#1B263B] p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#BABF8F]">
          Login
        </h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            className="p-3 rounded-lg bg-[#0D1B2A] text-[#DEDED0] placeholder-[#BABF8F]/60"
            placeholder="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="p-3 rounded-lg bg-[#0D1B2A] text-[#DEDED0] placeholder-[#BABF8F]/60"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-[#BABF8F] text-[#0D1B2A] py-3 rounded-lg font-semibold hover:bg-[#A2A77F] transition"
          >
            {loading ? "Logging in..." : "Sign In"}
          </button>

          {error && (
            <p className="mt-2 text-center text-sm text-red-400">{error}</p>
          )}
        </form>

        <p className="mt-6 text-center text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-[#BABF8F] underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

