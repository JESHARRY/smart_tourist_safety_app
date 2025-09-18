import { useState } from 'react';
import api from '../lib/api';

async function sha256Hex(s: string) {
  const enc = new TextEncoder();
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function Register() {
  const [form, setForm] = useState({ name: '', phone: '', idType: 'passport', idNumber: '', itinerary: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e: any) => {
    e.preventDefault();
    const kycHash = await sha256Hex(`${form.idType}:${form.idNumber}`);
    const itinerary = form.itinerary ? JSON.parse(form.itinerary) : [];
    const res = await api.post('/auth/register', { name: form.name, kycHash, itinerary });
    setMsg('Registered');
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <input className="border p-2" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="border p-2" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
        <select className="border p-2" value={form.idType} onChange={e=>setForm({...form,idType:e.target.value})}>
          <option value="passport">Passport</option>
          <option value="aadhaar">Aadhaar</option>
        </select>
        <input className="border p-2" placeholder="ID Number" value={form.idNumber} onChange={e=>setForm({...form,idNumber:e.target.value})} />
        <textarea className="border p-2" placeholder='Itinerary JSON (optional) e.g. [{"lat":12,"lon":77}]' value={form.itinerary} onChange={e=>setForm({...form,itinerary:e.target.value})} />
        <button className="bg-blue-600 text-white px-4 py-2">Submit</button>
      </form>
      {msg && <p className="mt-2 text-green-700">{msg}</p>}
    </div>
  );
}


