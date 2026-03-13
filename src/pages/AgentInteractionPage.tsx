import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";
import { agents } from "../constants";
import { ArrowLeft, Bot, Sparkles } from "lucide-react";

export default function AgentInteractionPage() {
  const { id } = useParams();
  const agent = agents.find(a => a.id === Number(id));
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  if (!agent) return <div className="pt-32 px-6 text-center">Agent not found</div>;

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `${agent.prompt || `You are ${agent.name}, an AI agent specialized in ${agent.category}. ${agent.description}.`} User prompt: ${prompt}. Please format your response using clean Markdown, use bold for emphasis, and avoid unnecessary asterisks. DO NOT include any introductory phrases like "Hello, I am [Agent Name]". Provide only the direct answer to the user's prompt.`,
      });
      setResponse(result.text || "No response generated.");
    } catch (error) {
      console.error(error);
      setResponse("Error generating response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 px-6 max-w-6xl mx-auto min-h-screen bg-white text-slate-900">
      <Link to="/explore" className="inline-flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 hover:text-emerald-600 mb-12 transition-colors">
        <ArrowLeft className="w-3 h-3 mr-2" /> Back to Directory
      </Link>
      
      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-4">
          <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200 shadow-sm sticky top-32">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold tracking-tighter uppercase mb-4">{agent.name}</h2>
            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600 mb-8">{agent.category}</div>
            <p className="text-sm leading-relaxed text-slate-600 font-light mb-8">{agent.description}</p>
            <div className="h-px bg-slate-200 mb-8"></div>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Status: Operational</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-8">
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Input Stream</label>
              <div className="text-[10px] font-mono text-slate-400">UTF-8 / EN-US</div>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full p-8 rounded-3xl border border-slate-200 bg-slate-50 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600/50 transition-all min-h-[200px]"
              placeholder="Enter command or query..."
            />
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="mt-6 w-full md:w-auto bg-emerald-600 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-emerald-700 transition-all disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  <span>Processing</span>
                </div>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-3" />
                  Execute Module
                </>
              )}
            </button>
          </div>

          {response && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-10 border border-slate-200 rounded-3xl bg-slate-50 shadow-sm"
            >
              <div className="flex justify-between items-center mb-8">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-600">Output Data</label>
                <div className="text-[10px] font-mono text-slate-400">ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
              </div>
              <div className="prose prose-slate max-w-none font-mono text-sm leading-relaxed text-slate-700">
                <ReactMarkdown
                  components={{
                    h3: ({ node, ...props }) => <h3 className="text-lg font-bold text-slate-900 mt-8 mb-4 uppercase tracking-tight" {...props} />,
                    p: ({ node, ...props }) => <p className="mb-6 opacity-80" {...props} />,
                    strong: ({ node, ...props }) => <strong className="font-bold text-emerald-700" {...props} />,
                    li: ({ node, ...props }) => <li className="mb-3 opacity-80 list-square ml-4" {...props} />,
                    code: ({ node, ...props }) => <code className="bg-slate-200 px-2 py-1 rounded text-emerald-800" {...props} />,
                  }}
                >
                  {response}
                </ReactMarkdown>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
