import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

export default function Navbar({ onSearch }: { onSearch: (query: string) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAgents, setActiveAgents] = useState(1500);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAgents(prev => prev + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="text-xl font-black text-slate-900 uppercase tracking-[0.3em]">
          Agent<span className="text-emerald-600">Hub</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-3 text-[10px] font-bold text-slate-500 bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
          </span>
          {activeAgents.toLocaleString()} NODES ACTIVE
        </div>

        <div className="hidden md:flex items-center gap-6">
          <form onSubmit={handleSearch} className="relative group">
            <input 
              type="text" 
              placeholder="Search modules..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-6 py-2 rounded-full text-xs border border-slate-200 bg-slate-100 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600/50 transition-all w-64 group-hover:w-80"
            />
            <Search className="absolute left-4 top-2.5 w-3 h-3 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          </form>
          
          <Link to="/login" className="text-[11px] font-bold text-slate-900 uppercase tracking-widest hover:text-emerald-600 transition-colors">
            Login
          </Link>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="flex items-center gap-2 text-[11px] font-bold text-slate-900 uppercase tracking-widest hover:text-emerald-600 transition-colors">
                Access
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
        <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X /> : <Menu />}</button>
      </div>
    </nav>
  );
}
