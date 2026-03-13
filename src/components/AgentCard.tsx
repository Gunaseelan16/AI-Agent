import React from "react";
import { Link } from "react-router-dom";
import { Star, CheckCircle, Users } from "lucide-react";

export default function AgentCard(props: any) {
  const { agent } = props;
  return (
    <div className="group [perspective:1000px] h-[380px]">
      <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute w-full h-full bg-white p-8 rounded-2xl border border-slate-200 shadow-sm [backface-visibility:hidden] flex flex-col transition-all duration-300 group-hover:border-emerald-500 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
          <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl border border-slate-100 transition-colors">🤖</div>
            {agent.badge && (
              <span className="bg-slate-900 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-[0.2em]">
                {agent.badge}
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2 transition-colors tracking-tight">{agent.name}</h3>
          <div className="flex items-center text-[10px] text-slate-500 uppercase tracking-widest mb-4 font-mono">
            {agent.developer} <CheckCircle className="w-3 h-3 ml-2 text-emerald-500" />
          </div>
          <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed font-light">{agent.description}</p>
          
          <div className="mt-auto grid grid-cols-2 gap-3">
            <div className="flex items-center text-[11px] text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 font-mono">
              <Star className="w-3 h-3 text-emerald-500 mr-2" />
              {agent.rating}
            </div>
            <div className="flex items-center text-[11px] text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 font-mono">
              <Users className="w-3 h-3 text-slate-400 mr-2" />
              {agent.users}
            </div>
          </div>
          <div className="text-[9px] text-slate-400 uppercase tracking-[0.3em] text-center mt-6 font-bold">Access Module →</div>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full bg-slate-900 p-8 rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-between shadow-lg">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-tighter uppercase">{agent.name}</h3>
            <div className="h-px bg-white/10 mb-6"></div>
            <p className="text-slate-300 text-sm leading-relaxed font-medium mb-6">{agent.description}</p>
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-2">Category</div>
            <div className="text-sm font-bold text-white uppercase tracking-tighter">{agent.category}</div>
          </div>
          
          <div className="flex flex-col gap-3">
            <Link to={`/agent/${agent.id}/try`} className="w-full bg-white text-slate-900 py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] text-center hover:bg-slate-100 transition-all shadow-xl">
              Try this
            </Link>
            <Link to={`/agent/${agent.id}/details`} className="w-full border border-white/20 text-white py-4 rounded-xl text-xs font-bold uppercase tracking-[0.2em] text-center hover:bg-white/10 transition-all">
              Documentation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
