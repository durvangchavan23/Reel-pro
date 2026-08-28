"use client";

import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const signUpHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/auth/sign-up", {
        username,
        email,
        password,
      });

      console.log(response.data);
      if (response.data.success) {
        router.replace("/sign-in");
      }
    } catch (error) {
      console.error("Sign-up error:", error);

      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.error || "Something went wrong");
      } else {
        setError("Something went wrong while signning in.");
      }
    }
  };

  return (
    <main className="bg-gray-50 px-4 md:px-8">
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="max-w-md w-full">
          <div className="p-6 rounded-lg bg-white border border-slate-300 shadow-xs md:p-8">
            <h1 className="text-slate-900 text-center text-3xl font-bold mb-3">
              Reel Pro
            </h1>

            <p className="text-center text-xl mb-3">Sign Up to your account</p>

            {error && (
              <p className="text-sm text-center text-red-500">{error}</p>
            )}

            <form className="space-y-6 mt-10" onSubmit={signUpHandler}>
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 text-slate-900 font-medium text-sm inline-block sm:text-lg"
                >
                  Username :
                </label>
                <input
                  type="text"
                  placeholder="John"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  id="username"
                  name="username"
                  required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 text-slate-900 font-medium text-sm inline-block sm:text-lg"
                >
                  Email :
                </label>
                <input
                  type="email"
                  placeholder="john.dev@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  name="email"
                  required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 text-slate-900 font-medium text-sm sm:text-lg inline-block"
                >
                  Password :
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-lg"
              >
                Sign Up
              </button>

              <div className="text-slate-900 text-sm text-center">
                Already have an account?{" "}
                <Link
                  href={"/sign-in"}
                  className="text-blue-700 hover:underline ml-1 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  Sign In
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
