import { useState } from 'react';
import api from '../lib/api';

export default function Login() {
  const [email, setEmail] = useState('admin@sih.local');
  const [password, setPassword] = useState('admin123');
  const [msg, setMsg] = useState('');

  const submit = async (e: any) => {
    e.preventDefault();
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.data.token);
    setMsg('Logged in');
  };

  return (
    <div className="max-w-sm mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <input className="border p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-gray-800 text-white px-4 py-2">Login</button>
      </form>
      {msg && <p className="mt-2 text-green-700">{msg}</p>}
    </div>
  );
}


