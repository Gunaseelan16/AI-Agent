import React from "react";
import { Link } from "react-router-dom";

export default function DeveloperPage() {
  return (
    <div className="pt-32 px-6 max-w-3xl mx-auto text-center min-h-screen bg-white text-slate-900">
      <h2 className="text-4xl font-bold text-slate-900 mb-6">Become a Developer</h2>
      <p className="text-lg text-slate-600 mb-8">
        Join our community of AI developers and start building, testing, and deploying your own agents on AgentHub.
      </p>
      <Link to="/become-developer" className="bg-emerald-600 text-white px-8 py-3 rounded-full font-medium hover:bg-emerald-700 transition">
        Apply Now
      </Link>
    </div>
  );
}
