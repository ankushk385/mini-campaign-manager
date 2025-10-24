import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api';

export default function CampaignDetails(){
  const { id } = useParams();
  const [c, setC] = useState(null);
  useEffect(()=>{ load(); },[]);
  const load = async ()=>{
    try {
      const res = await api.get('/campaigns');
      const found = (res.data||[]).find(x=> (x._id||x.name)===id);
      if(found) return setC(found);
    } catch(e){
      const arr = JSON.parse(localStorage.getItem('campaigns')||'[]');
      const found = arr.find(x=> (x._id||x.name)===id);
      if(found) setC(found);
    }
  };
  if(!c) return <div>Loading...</div>;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{c.name}</h1>
      <div className="bg-white p-4 rounded shadow space-y-2">
        <div><strong>Type:</strong> {c.type}</div>
        <div><strong>Status:</strong> {c.status}</div>
        <div><strong>Sent:</strong> {c.sent||0}</div>
        <div><strong>Replies:</strong> {c.replies||0}</div>
        <div><strong>Created At:</strong> {new Date(c.createdAt).toLocaleString()}</div>
        <div><strong>Description:</strong><p className="mt-2">{c.description}</p></div>
      </div>
    </div>
  );
}
