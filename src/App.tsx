import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { DeveloperProvider } from "./context/DeveloperContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ExploreAgentsPage from "./pages/ExploreAgentsPage";
import DeveloperPage from "./pages/DeveloperPage";
import AgentDetailsPage from "./pages/AgentDetailsPage";
import AgentInteractionPage from "./pages/AgentInteractionPage";
import BecomeDeveloperPage from "./pages/BecomeDeveloperPage";
import DashboardPage from "./pages/DashboardPage";
import ShockingFooter from "./components/ShockingFooter";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <DeveloperProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar onSearch={setSearchQuery} />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/explore" element={<ExploreAgentsPage />} />
              <Route path="/developer" element={<DeveloperPage />} />
              <Route path="/become-developer" element={<BecomeDeveloperPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/agent/:id/details" element={<AgentDetailsPage />} />
              <Route path="/agent/:id/try" element={<AgentInteractionPage />} />
              <Route path="*" element={<HomePage searchQuery="" />} />
            </Routes>
          </div>
          <ShockingFooter />
        </div>
      </Router>
    </DeveloperProvider>
  );
}
