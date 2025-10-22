import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Knowledge from "./pages/Knowledge";
import PendingRequests from "./pages/PendingRequests";
const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen p-6">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">HITL Supervisor Panel</h1>
          <nav className="space-x-4">
            <Link to="/" className="text-sm text-gray-600">
              Home
            </Link>
            <Link to="/pending" className="text-sm text-gray-600">
              Pending
            </Link>
            <Link to="/knowledge" className="text-sm text-gray-600">
              Learned Answers
            </Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pending" element={<PendingRequests />} />
          <Route path="/knowledge" element={<Knowledge />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
