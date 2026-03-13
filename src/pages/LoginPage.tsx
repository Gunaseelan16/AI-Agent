import React from "react";
import { SignIn } from "@clerk/clerk-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6 bg-slate-50">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
        <div className="hidden md:block space-y-6">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
            Welcome to <br />
            <span className="text-emerald-600">AgentHub</span>
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Unlock the power of decentralized AI agents. Access your dashboard, manage your modules, and scale your operations with ease.
          </p>
        </div>
        <div className="flex justify-center">
          <SignIn routing="path" path="/login" />
        </div>
      </div>
    </div>
  );
}
