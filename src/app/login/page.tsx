"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Anchor, Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleAuth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (isRegister && !name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (isRegister && !/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }
    setSuccess(true);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
            <Anchor size={30} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Coast Connect</h1>
          <p className="mt-2 text-sm text-slate-500">
            {isRegister ? "Create your account and stay connected to the ocean." : "Welcome back! Sign in to continue."}
          </p>
        </div>

        {success ? (
          <div className="space-y-5 text-center">
            <div className="rounded-2xl bg-emerald-50 p-5">
              <h2 className="text-xl font-semibold text-emerald-800">Demo Access Successful!</h2>
              <p className="mt-2 text-sm text-emerald-700">Your details passed the demo validation.</p>
            </div>
            <button onClick={() => router.push("/")} className="w-full rounded-xl bg-cyan-700 px-5 py-3 font-semibold text-white hover:bg-cyan-800">
              Go to Dashboard
            </button>
          </div>
        ) : (
          <>
            <form onSubmit={handleAuth} className="space-y-4">
              {isRegister && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Full Name</label>
                    <div className="flex items-center rounded-xl border border-slate-200 px-4">
                      <User size={18} className="text-slate-400" />
                      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="w-full bg-transparent px-3 py-3 outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Phone Number</label>
                    <div className="flex items-center rounded-xl border border-slate-200 px-4">
                      <Phone size={18} className="text-slate-400" />
                      <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit phone number" maxLength={10} className="w-full bg-transparent px-3 py-3 outline-none" />
                    </div>
                  </div>
                </>
              )}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email Address</label>
                <div className="flex items-center rounded-xl border border-slate-200 px-4">
                  <Mail size={18} className="text-slate-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full bg-transparent px-3 py-3 outline-none" />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <div className="flex items-center rounded-xl border border-slate-200 px-4">
                  <Lock size={18} className="text-slate-400" />
                  <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" className="w-full bg-transparent px-3 py-3 outline-none" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-400" aria-label="Toggle password visibility">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
              <button type="submit" className="w-full rounded-xl bg-cyan-700 px-5 py-3 font-semibold text-white hover:bg-cyan-800">
                {isRegister ? "Create Account" : "Sign In"}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-500">
              {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
              <button onClick={() => { setIsRegister(!isRegister); setError(""); }} className="font-semibold text-cyan-700 hover:underline">
                {isRegister ? "Sign In" : "Register"}
              </button>
            </p>
          </>
        )}

        <div className="mt-8 border-t border-slate-100 pt-5 text-center">
          <p className="text-xs text-slate-400">English · தமிழ் · తెలుగు</p>
          <p className="mt-2 text-xs text-slate-400">© 2026 Coast Connect</p>
        </div>
      </div>
    </main>
  );
}

