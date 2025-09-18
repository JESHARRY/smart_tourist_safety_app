import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Smart Tourist Safety (SIH)</h1>
      <div className="flex gap-4">
        <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded">Register</Link>
        <Link href="/login" className="px-4 py-2 bg-gray-800 text-white rounded">Login</Link>
        <Link href="/dashboard" className="px-4 py-2 bg-emerald-600 text-white rounded">Dashboard</Link>
      </div>
    </div>
  );
}


