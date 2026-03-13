import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDevelopers } from "../context/DeveloperContext";

export default function BecomeDeveloperPage() {
  const [formData, setFormData] = useState({ name: "", expertise: "", bio: "" });
  const { addDeveloper } = useDevelopers();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.expertise && formData.bio) {
      addDeveloper(formData);
      navigate("/");
    }
  };

  return (
    <div className="pt-32 px-6 max-w-7xl mx-auto min-h-screen bg-white text-slate-900">
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Become a Developer</h1>
      
      <form onSubmit={handleSubmit} className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="p-4 rounded-xl border border-slate-200 bg-white focus:border-emerald-600 focus:outline-none"
            required
          />
          <input
            type="text"
            placeholder="Expertise"
            value={formData.expertise}
            onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
            className="p-4 rounded-xl border border-slate-200 bg-white focus:border-emerald-600 focus:outline-none"
            required
          />
        </div>
        <textarea
          placeholder="Bio"
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          className="w-full p-4 rounded-xl border border-slate-200 bg-white focus:border-emerald-600 focus:outline-none mb-6"
          rows={4}
          required
        />
        <button type="submit" className="px-6 py-3 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition">
          Register as Developer
        </button>
      </form>
    </div>
  );
}
