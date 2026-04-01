import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, User, LogIn, LayoutDashboard, LogOut, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export function Navbar() {
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [theme, setTheme] = useState(localStorage.getItem('eduportal_theme') || 'dark');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('eduportal_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center p-4 md:px-8 mb-8 sticky top-4 z-50 bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl border border-white/10 dark:border-slate-800/50 rounded-2xl mx-4">
      <div className="flex items-center gap-2 text-2xl font-bold">
        <Link to="/" className="bg-gradient-to-r from-edu-blue to-edu-coral bg-clip-text text-transparent flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-edu-blue" /> EduPortal
        </Link>
      </div>

      <div className="flex gap-4 sm:gap-8 my-4 md:my-0">
        <Link to="/" className={`flex items-center gap-2 font-medium transition-colors ${path === '/' ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>Home</Link>
        {(!user || user.role === 'student') && (
          <Link to="/student" className={`flex items-center gap-2 font-medium transition-colors ${path.startsWith('/student') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
            <User className="w-[18px] h-[18px]" /> Student
          </Link>
        )}
        {(!user || user.role === 'admin') && (
          <Link to="/admin" className={`flex items-center gap-2 font-medium transition-colors ${path.startsWith('/admin') ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}>
            <LayoutDashboard className="w-[18px] h-[18px]" /> Admin
          </Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="p-2 border border-slate-200 dark:border-slate-700/50 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun className="w-5 h-5 text-slate-100" /> : <Moon className="w-5 h-5 text-slate-900" />}
        </button>
        {user ? (
          <>
            <div className="hidden sm:block text-slate-500">
              Welcome, <span className="text-edu-blue font-semibold">{user.name || user.id}</span>
            </div>
            <button onClick={handleLogout} className="bg-white/10 dark:bg-slate-800/30 border border-white/20 dark:border-slate-700/50 text-slate-900 dark:text-white px-5 py-2.5 rounded-xl backdrop-blur-md transition-all hover:bg-white/20 dark:hover:bg-slate-700/50 flex items-center gap-2">
              <LogOut className="w-[18px] h-[18px]" /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="bg-edu-blue hover:bg-edu-blue-hover text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-md shadow-edu-blue/20 flex items-center justify-center gap-2">
            <LogIn className="w-[18px] h-[18px]" /> Login
          </Link>
        )}
      </div>
    </nav>
  );
}
