import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AgentCard from "../components/AgentCard";
import { agents, categories } from "../constants";
import { useDevelopers } from "../context/DeveloperContext";
import { Terminal, Code2, Cpu, Globe } from "lucide-react";

export default function HomePage({ searchQuery }: { searchQuery: string }) {
  const [activeCategory, setActiveCategory] = useState("All Agents");
  const { developers } = useDevelopers();

  const filteredAgents = agents.filter(a => {
    const matchesCategory = activeCategory === "All Agents" || a.category === activeCategory;
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          a.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 bg-white text-slate-900 min-h-screen font-sans">
      {/* Hero Section - Editorial Style */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#e2e8f0_0%,transparent_100%)]"></div>
          <div className="grid grid-cols-12 h-full w-full border-x border-slate-200">
            {[...Array(11)].map((_, i) => (
              <div key={i} className="border-r border-slate-200 h-full"></div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-[10px] uppercase tracking-[0.2em] mb-8 text-emerald-600">
            <Terminal className="w-3 h-3" /> System Online: v2.4.0
          </div>
          <h1 className="text-[12vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter uppercase mb-8">
            Vibe <span className="text-emerald-600 italic font-serif lowercase">Coding</span> <br />
            Intelligence
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            The world's first marketplace for high-performance AI agents. 
            Built for developers who code at the speed of thought.
          </p>
        </motion.div>
      </section>

      {/* Stats / Features - Technical Grid */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-200">
          {[
            { label: "Active Nodes", val: "1,500+", icon: Cpu },
            { label: "Daily Queries", val: "2.4M", icon: Code2 },
            { label: "Global Latency", val: "42ms", icon: Globe },
            { label: "Success Rate", val: "99.9%", icon: Terminal },
          ].map((stat, i) => (
            <div key={i} className="p-8 flex flex-col items-center text-center group hover:bg-white transition-colors">
              <stat.icon className="w-5 h-5 mb-4 text-emerald-600 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="text-2xl font-mono font-bold mb-1">{stat.val}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters - Minimalist */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-emerald-600 mb-4 font-bold">Directory</div>
            <h2 className="text-4xl font-bold tracking-tight">Available Modules</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all border ${
                  activeCategory === cat 
                    ? 'bg-emerald-600 text-white border-emerald-600' 
                    : 'bg-transparent text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredAgents.map(agent => <AgentCard key={agent.id} agent={agent} />)}
        </div>
      </section>

      {/* Developers Section */}
      {developers.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-200">
          <div className="text-xs uppercase tracking-[0.3em] text-emerald-600 mb-4 font-bold">Collaborators</div>
          <h2 className="text-4xl font-bold tracking-tight mb-12">Top Architects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {developers.map((dev, i) => (
              <div key={i} className="p-8 bg-white border border-slate-200 rounded-2xl hover:border-emerald-600/30 transition-all group">
                <div className="text-xs font-mono text-slate-400 mb-4">ID: 00{i + 1}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">{dev.name}</h3>
                <p className="text-xs text-emerald-600/60 uppercase tracking-widest mb-6">{dev.expertise}</p>
                <p className="text-sm text-slate-600 leading-relaxed italic">"{dev.bio}"</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
