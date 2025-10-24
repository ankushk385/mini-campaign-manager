import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard(){
  const [campaigns, setCampaigns] = useState([]);
  useEffect(()=>{ fetchData(); },[]);
  const fetchData = async()=> {
    try {
      const res = await api.get('/campaigns');
      setCampaigns(res.data || []);
    } catch(e){
      // fallback to localStorage
      const raw = localStorage.getItem('campaigns') || '[]';
      setCampaigns(JSON.parse(raw));
    }
  };

  const stats = {
    active: campaigns.filter(c=>c.status==='Active').length,
    sent: campaigns.reduce((s,c)=>s+(c.sent||0),0),
    replies: campaigns.reduce((s,c)=>s+(c.replies||0),0),
    meetings: Math.floor((campaigns.reduce((s,c)=>s+(c.replies||0),0))/3)
  };

  const data = campaigns.slice(0,8).map((c,i)=>({ name: c.name.slice(0,8)||('C'+i), sent: c.sent||0 }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Active Campaigns</div>
          <div className="text-2xl font-semibold">{stats.active}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Emails Sent</div>
          <div className="text-2xl font-semibold">{stats.sent}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Replies</div>
          <div className="text-2xl font-semibold">{stats.replies}</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-gray-500">Meetings Booked</div>
          <div className="text-2xl font-semibold">{stats.meetings}</div>
        </div>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h3 className="font-semibold mb-2">Recent Sent (sample)</h3>
        <div style={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <LineChart data={data.length?data:[{name:'No',sent:0}]}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sent" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4">
          <Link to="/campaigns" className="text-sm text-blue-600">View all campaigns →</Link>
        </div>
      </div>
    </div>
  );
}
