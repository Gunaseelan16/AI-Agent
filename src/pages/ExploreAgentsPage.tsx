import React, { useState } from "react";
import { agents, categories } from "../constants";
import AgentCard from "../components/AgentCard";
import { Terminal } from "lucide-react";

export default function ExploreAgentsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Agents");

  const filteredAgents = selectedCategory === "All Agents"
    ? agents
    : agents.filter(agent => agent.category === selectedCategory);

  return (
    <div className="pt-32 px-6 max-w-7xl mx-auto min-h-screen bg-white text-slate-900">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-[10px] uppercase tracking-[0.2em] mb-4 text-emerald-600">
            <Terminal className="w-3 h-3" /> System Explorer
          </div>
          <h2 className="text-5xl font-bold tracking-tighter uppercase">Explore <span className="text-emerald-600 italic font-serif lowercase">Agents</span></h2>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all border ${
                selectedCategory === category
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "bg-transparent text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 pb-24">
        {filteredAgents.map(agent => <AgentCard key={agent.id} agent={agent} />)}
      </div>
    </div>
  );
}
