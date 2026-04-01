import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authenticate } from '../../lib/database';
import { ShieldAlert } from 'lucide-react';

export function AdminLogin() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = await authenticate(id, password);
    if (!user) {
      setError('Invalid admin credentials.');
      return;
    }

    if (user.role !== 'admin') {
      setError('Unauthorized privilege level.');
      return;
    }

    login(user);
    navigate('/admin');
  };

  return (
    <div className="w-full max-w-md mx-auto mt-16 p-8 bg-white/50 dark:bg-slate-900/40 backdrop-blur-xl border border-edu-coral/20 rounded-2xl shadow-xl shadow-edu-coral/5">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 bg-edu-coral/10 rounded-lg">
          <ShieldAlert className="w-6 h-6 text-edu-coral" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-edu-coral to-red-500 bg-clip-text text-transparent">Admin Authentication</h2>
      </div>
      <p className="text-slate-500 mb-8 mt-1">Authorized personnel only. Secure tunnel access.</p>
      
      {error && <div className="p-3 mb-6 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-lg text-sm">{error}</div>}

      <form onSubmit={handleLogin} className="flex flex-col gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Admin ID</label>
          <input 
            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl font-sans outline-none focus:border-edu-coral focus:ring-1 focus:ring-edu-coral transition-all" 
            type="text" 
            placeholder="admin" 
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
          <input 
            className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl font-sans outline-none focus:border-edu-coral focus:ring-1 focus:ring-edu-coral transition-all" 
            type="password" 
            placeholder="••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="mt-2 bg-edu-coral hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-edu-coral/20">
          Establish Secure Connection
        </button>
      </form>
      <div className="text-center mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/50">
        <Link to="/login" className="text-slate-500 hover:text-edu-coral transition-colors text-sm font-medium">Return to Standard Login</Link>
      </div>
    </div>
  );
}
