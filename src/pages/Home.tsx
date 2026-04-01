import { BookOpen, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="w-full flex-col flex gap-12 max-w-7xl mx-auto px-4">
      <section className="text-center py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          <span className="bg-gradient-to-r from-edu-blue to-edu-coral bg-clip-text text-transparent">Empowering</span> Your <br className="hidden md:block"/> Academic Journey
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Access your courses, manage student data intelligently, and securely host curriculum materials—all from a single, blazing-fast dashboard.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/student" className="bg-edu-blue hover:bg-edu-blue-hover text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-edu-blue/30 w-full sm:w-auto text-center">
            Student Portal
          </Link>
          <Link to="/admin" className="bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white px-8 py-3.5 rounded-xl backdrop-blur-md transition-all hover:bg-slate-100 dark:hover:bg-slate-700 w-full sm:w-auto text-center">
            Staff & Admin Login
          </Link>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8 text-center text-slate-900 dark:text-white">Why EduPortal?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-900/60 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:-translate-y-1 transition-transform">
            <div className="bg-edu-blue/10 dark:bg-edu-blue/20 p-3 rounded-lg w-fit mb-4">
              <BookOpen className="w-8 h-8 text-edu-blue" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Centralized Materials</h3>
            <p className="text-slate-600 dark:text-slate-400">Class notes and curriculum files organized securely under your authenticated profile.</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900/60 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:-translate-y-1 transition-transform">
            <div className="bg-edu-green/10 dark:bg-edu-green/20 p-3 rounded-lg w-fit mb-4">
              <Star className="w-8 h-8 text-edu-green" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Admin Privileges</h3>
            <p className="text-slate-600 dark:text-slate-400">Strictly regulated account provisioning. Students accounts are generated only by staff.</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900/60 p-8 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:-translate-y-1 transition-transform">
            <div className="bg-edu-coral/10 dark:bg-edu-coral/20 p-3 rounded-lg w-fit mb-4">
              <Zap className="w-8 h-8 text-edu-coral" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Blazing Fast</h3>
            <p className="text-slate-600 dark:text-slate-400">Powered by the absolute cutting edge React ecosystem ensuring instantaneous routing.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
