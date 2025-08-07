"use client";

import { useState } from "react";
import { auth } from "./lib/firebase";
import {
  signInWithEmailAndPassword,
  deleteUser,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const Spinner = (
    <svg
      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );

  const handleDelete = async () => {
    setIsLoading(true);
    setStatus("Signing in...");
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      setStatus("Deleting account...");
      await deleteUser(userCredential.user);
      setStatus("✅ Account deleted successfully.");
    } catch (error: unknown) {
      if (error instanceof Error) {
        setStatus(`❌ Error: ${error.message}`);
      } else {
        setStatus("❌ An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setStatus("Signing in with Google...");
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      setStatus("Deleting account...");
      await deleteUser(userCredential.user);
      setStatus("✅ Account deleted successfully.");
    } catch (error: unknown) {
      if (error instanceof Error) {
        setStatus(`❌ Error: ${error.message}`);
      } else {
        setStatus("❌ An unknown error occurred.");
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-start p-6 font-sans">
      <header className="w-full max-w-md mb-8 flex flex-col items-center text-center">
        <Image
          src="/logo.png"
          alt="Shepherd Project Logo"
          width={120}
          height={40}
          className="mb-4"
        />
        <h1 className="text-3xl font-bold text-blue-900">Shepherd Project</h1>
        <h2 className="text-lg text-blue-700 font-medium">
          Account Deletion Portal
        </h2>
        <p className="text-blue-600 mt-2 text-sm">
          Sign in to delete your Firebase account
        </p>
      </header>

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-blue-100">
        <button
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading || isLoading}
          className="w-full flex items-center justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-100 transition"
        >
          {isGoogleLoading ? (
            Spinner
          ) : (
            <>
              <FcGoogle className="w-5 h-5 mr-2" />
              Delete with Google
            </>
          )}
        </button>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500 text-xs uppercase tracking-wide">
              Or use email
            </span>
          </div>
        </div>

        <form className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-blue-800"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="mt-1 w-full px-3 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-blue-800"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full px-3 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="button"
            onClick={handleDelete}
            disabled={isLoading || isGoogleLoading}
            className={`w-full flex justify-center items-center py-2 px-4 rounded-md text-sm font-semibold text-white ${
              isLoading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
          >
            {isLoading ? (
              <>
                {Spinner}
                Processing...
              </>
            ) : (
              "Delete Account Permanently"
            )}
          </button>
        </form>

        {status && (
          <div
            className={`mt-5 p-3 rounded-md text-sm transition ${
              status.includes("✅")
                ? "bg-green-100 text-green-800 border border-green-200"
                : "bg-red-100 text-red-800 border border-red-200"
            }`}
          >
            {status}
          </div>
        )}

        <div className="mt-6 p-3 bg-yellow-100 text-yellow-800 text-xs rounded-md border border-yellow-300">
          ⚠ <strong>Warning:</strong> This action is irreversible. Your data
          will be permanently removed.
        </div>
      </div>

      <footer className="mt-10 text-xs text-blue-600 text-center">
        © {new Date().getFullYear()} arcitec company. All rights reserved.
      </footer>
    </main>
  );
}
