import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const signup = async () => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) return setError(error.message);

    alert("Signup successful. Please login.");
    navigate("/login");
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="bg-white p-6 w-96 rounded shadow">
        <h2 className="text-xl mb-4">Sign Up</h2>

        <input
          className="border w-full mb-2 p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border w-full mb-2 p-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={signup}
          className="bg-black text-white w-full py-2"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
