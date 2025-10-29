import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  useEffect(() => {
    load();
  }, []);
  const load = async () => {
    try {
      const res = await api.get("/campaigns");
      setCampaigns(res.data || []);
    } catch (e) {
      const raw = localStorage.getItem("campaigns") || "[]";
      setCampaigns(JSON.parse(raw));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Campaigns</h1>
        <Link
          to="/campaigns/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create New Campaign
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full divide-y">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Sent</th>
              <th className="px-4 py-2 text-left">Replies</th>
              <th className="px-4 py-2 text-left">Created At</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c._id || c.name} className="border-t">
                <td className="px-4 py-2">
                  <Link
                    to={`/campaigns/${c._id || c.name}`}
                    className="text-blue-600"
                  >
                    {c.name}
                  </Link>
                </td>
                <td className="px-4 py-2">{c.status}</td>
                <td className="px-4 py-2">{c.sent || 0}</td>
                <td className="px-4 py-2">{c.replies || 0}</td>
                <td className="px-4 py-2">
                  {new Date(c.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
            {campaigns.length === 0 && (
              <tr>
                <td className="p-4" colSpan="5">
                  No campaigns yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
