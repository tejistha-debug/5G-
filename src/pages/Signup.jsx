import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("✅ Signup successful! You can now log in.");
      setTimeout(() => navigate("/login"), 2000); // redirect after 2 sec
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0D1B2A] text-[#DEDED0]">
      <div className="w-full max-w-md bg-[#1B263B] p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#BABF8F]">
          Sign Up
        </h1>
        <form onSubmit={handleSignup} className="flex flex-col gap-4">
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
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          {message && (
            <p className="mt-2 text-center text-sm text-[#BABF8F]">{message}</p>
          )}
        </form>

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-[#BABF8F] underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}


