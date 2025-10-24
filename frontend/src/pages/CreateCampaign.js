import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const schema = z.object({
  name: z.string().min(3, 'Name too short'),
  type: z.enum(['Email','WhatsApp']),
  description: z.string().optional()
});

export default function CreateCampaign(){
  const { register, handleSubmit, formState:{ errors } } = useForm({
    resolver: zodResolver(schema)
  });
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await api.post('/campaigns', data);
      toast.success('Campaign created');
      // save to localStorage as fallback
      const raw = localStorage.getItem('campaigns') || '[]';
      const arr = JSON.parse(raw);
      arr.push(res.data);
      localStorage.setItem('campaigns', JSON.stringify(arr));
      setTimeout(()=> navigate('/campaigns'), 600);
    } catch(e){
      // If API fails, save to localStorage
      const stored = JSON.parse(localStorage.getItem('campaigns')||'[]');
      const fallback = { _id: Date.now().toString(), ...data, status:'Active', sent:0, replies:0, createdAt: new Date() };
      stored.push(fallback);
      localStorage.setItem('campaigns', JSON.stringify(stored));
      toast.success('Campaign saved locally');
      navigate('/campaigns');
    }
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Create Campaign</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-4 rounded shadow">
        <div>
          <label className="block text-sm">Campaign Name</label>
          <input {...register('name')} className="mt-1 w-full border rounded px-3 py-2" />
          {errors.name && <div className="text-sm text-red-600">{errors.name.message}</div>}
        </div>

        <div>
          <label className="block text-sm">Type</label>
          <select {...register('type')} className="mt-1 w-full border rounded px-3 py-2">
            <option value="">Select</option>
            <option value="Email">Email</option>
            <option value="WhatsApp">WhatsApp</option>
          </select>
          {errors.type && <div className="text-sm text-red-600">{errors.type.message}</div>}
        </div>

        <div>
          <label className="block text-sm">Description</label>
          <textarea {...register('description')} className="mt-1 w-full border rounded px-3 py-2" rows="4" />
        </div>

        <div className="flex gap-2">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Create</button>
          <button type="button" onClick={()=>window.history.back()} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
}
