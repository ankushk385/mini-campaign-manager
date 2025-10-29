import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Campaigns from "./pages/Campaigns";
import CreateCampaign from "./pages/CreateCampaign";
import CampaignDetails from "./pages/CampaignDetails";
import { ToastContainer } from "react-toastify";

function Layout({ children }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-64 bg-white border-r p-4">
        <h2 className="text-xl font-bold mb-6">Mini Campaign</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/" className="text-gray-700 hover:text-black">
            Dashboard
          </Link>
          <Link to="/campaigns" className="text-gray-700 hover:text-black">
            Campaigns
          </Link>
          <Link to="/settings" className="text-gray-700 hover:text-black">
            Settings
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/campaigns/new" element={<CreateCampaign />} />
        <Route path="/campaigns/:id" element={<CampaignDetails />} />
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
      <ToastContainer position="top-right" />
    </Layout>
  );
}
