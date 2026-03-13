import React from "react";
import { motion } from "framer-motion";

export default function ShockingFooter() {
  return (
    <footer className="bg-slate-50 text-slate-900 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="space-y-4">
            <h4 className="text-4xl font-bold tracking-tighter">AGENT<span className="text-emerald-600">HUB</span></h4>
            <p className="text-slate-500">The future of autonomous intelligence, engineered for the next generation.</p>
          </div>
          <div className="space-y-4">
            <h5 className="font-semibold text-emerald-600 uppercase tracking-widest text-sm">Infrastructure</h5>
            <ul className="space-y-2 text-slate-500">
              <li>Neural Core v3.1</li>
              <li>Quantum Latency</li>
              <li>Edge Deployment</li>
              <li>Autonomous Scaling</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-semibold text-emerald-600 uppercase tracking-widest text-sm">Intelligence</h5>
            <ul className="space-y-2 text-slate-500">
              <li>Reinforcement Learning</li>
              <li>Predictive Analytics</li>
              <li>Agent Swarm Logic</li>
              <li>Contextual Memory</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-semibold text-emerald-600 uppercase tracking-widest text-sm">Access</h5>
            <button className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold hover:bg-slate-800 transition">
              Request Beta
            </button>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-400 text-sm">&copy; 2026 AgentHub Inc. All rights reserved. Unauthorized access prohibited.</p>
          <motion.div 
            className="flex gap-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-xs font-mono text-emerald-600">SYSTEM STATUS: ONLINE</span>
            <span className="text-xs font-mono text-emerald-600">LATENCY: 0.04ms</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
