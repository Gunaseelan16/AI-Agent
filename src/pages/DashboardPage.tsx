import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "00:00", performance: 4000, latency: 2400 },
  { name: "04:00", performance: 3000, latency: 1398 },
  { name: "08:00", performance: 2000, latency: 9800 },
  { name: "12:00", performance: 2780, latency: 3908 },
  { name: "16:00", performance: 1890, latency: 4800 },
  { name: "20:00", performance: 2390, latency: 3800 },
  { name: "24:00", performance: 3490, latency: 4300 },
];

export default function DashboardPage() {
  return (
    <div className="pt-32 px-6 max-w-7xl mx-auto min-h-screen bg-white text-slate-900">
      <h1 className="text-5xl font-extrabold text-slate-900 mb-12 tracking-tighter">Agent Performance Dashboard</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <motion.div 
          className="lg:col-span-2 p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-bold mb-6">Real-time Throughput</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Area type="monotone" dataKey="performance" stroke="#059669" fill="#10b981" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div 
          className="p-8 bg-slate-900 text-white rounded-3xl shadow-lg"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-2xl font-bold mb-6 text-emerald-400">System Health</h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-400">Memory Usage</p>
              <div className="w-full bg-slate-700 h-2 rounded-full mt-2">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-400">Agent Swarm Load</p>
              <div className="w-full bg-slate-700 h-2 rounded-full mt-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="p-8 bg-slate-50 rounded-3xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold mb-6">Agent Configuration</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" placeholder="Agent Name" className="p-4 rounded-xl border border-slate-200 bg-white focus:border-emerald-600 focus:outline-none" />
          <select className="p-4 rounded-xl border border-slate-200 bg-white focus:border-emerald-600 focus:outline-none">
            <option>Model: Gemini 3.1 Pro</option>
            <option>Model: Gemini 3.1 Flash</option>
          </select>
          <textarea placeholder="Agent Instructions" className="md:col-span-2 p-4 rounded-xl border border-slate-200 bg-white focus:border-emerald-600 focus:outline-none" rows={4} />
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-medium hover:bg-emerald-700 transition">
            Deploy Agent
          </button>
        </form>
      </div>
    </div>
  );
}
