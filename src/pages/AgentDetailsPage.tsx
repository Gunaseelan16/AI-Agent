import React from "react";
import { useParams, Link } from "react-router-dom";
import { agents } from "../constants";

export default function AgentDetailsPage() {
  const { id } = useParams();
  const agent = agents.find(a => a.id === Number(id));

  if (!agent) return <div className="pt-32 px-6 text-center">Agent not found</div>;

  return (
    <div className="pt-32 px-6 max-w-3xl mx-auto min-h-screen bg-white text-slate-900">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">{agent.name}</h2>
      <p className="text-lg text-slate-600 mb-8">{agent.description}</p>
      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8">
        <h3 className="font-bold mb-2 text-emerald-700">Developer: {agent.developer}</h3>
        <p className="text-slate-600">Category: {agent.category}</p>
        <p className="text-slate-600">Rating: {agent.rating}</p>
        <p className="text-slate-600">Users: {agent.users}</p>
        <p className="text-slate-600">Price: {agent.price}</p>
      </div>
      <Link to={`/agent/${agent.id}/try`} className="bg-emerald-600 text-white px-8 py-3 rounded-full font-medium hover:bg-emerald-700 transition">
        Try it Now
      </Link>
    </div>
  );
}
