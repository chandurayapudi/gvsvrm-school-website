"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {

    e.preventDefault();

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem("isAdmin", "true");

      router.push("/admin");

    } else {

      alert("Invalid Credentials");

    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md"
      >

        <h1 className="text-3xl font-bold text-center text-blue-900 mb-8">
          Admin Login
        </h1>

        <div className="mb-6">

          <label className="block mb-2 font-medium">
            Username
          </label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            className="w-full p-3 border rounded-lg outline-none"
            required
          />

        </div>

        <div className="mb-6">

          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full p-3 border rounded-lg outline-none"
            required
          />

        </div>

        <button
          type="submit"
          className="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800"
        >
          Login
        </button>

      </form>

    </div>
  );
}