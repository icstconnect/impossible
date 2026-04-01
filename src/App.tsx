import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Auth/Login';
import { AdminLogin } from './pages/Auth/AdminLogin';
import { createStudent } from './lib/database';
import { User, Book, Settings, Users, FolderUp } from 'lucide-react';
import './App.css';

const StudentDashboard = () => (
  <div className="max-w-7xl mx-auto px-4 w-full">
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Student Portal</h2>
      <p className="text-slate-500 mt-2">Welcome back. Here is your dashboard overview.</p>
    </div>
    <div className="flex flex-wrap gap-6 mt-4">
      <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/50 flex-1 min-w-[300px] shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-edu-blue/10 dark:bg-edu-blue/20 rounded-lg"><User className="w-5 h-5 text-edu-blue" /></div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Profile</h3>
        </div>
        <p className="text-slate-500">Manage your personal details and academic standing.</p>
      </div>
      <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/50 flex-[2] min-w-[300px] shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-edu-green/10 dark:bg-edu-green/20 rounded-lg"><Book className="w-5 h-5 text-edu-green" /></div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Course Notes</h3>
        </div>
        <p className="text-slate-500">View notes uploaded by your administrators for your active curriculum.</p>
        <div className="mt-6 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-slate-500">
          No new notes available.
        </div>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [newStudentId, setNewStudentId] = useState('');
  const [newStudentPass, setNewStudentPass] = useState('');
  const [msg, setMsg] = useState('');

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentId || !newStudentPass) return;
    const success = await createStudent(newStudentId, newStudentPass);
    if (success) {
      setMsg(`Successfully registered student ID: ${newStudentId}`);
    } else {
      setMsg(`Error: Student ID ${newStudentId} already exists.`);
    }
    setNewStudentId('');
    setNewStudentPass('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-edu-blue to-edu-coral bg-clip-text text-transparent w-fit">Admin Portal</h2>
        <p className="text-slate-500 mt-2">Manage architecture and personnel from root control.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {/* Profile */}
        <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/50 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="w-5 h-5 text-slate-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Settings</h3>
          </div>
          <p className="text-slate-500">System parameters and portal configuration mapping.</p>
        </div>
        
        {/* Manage Students */}
        <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-2xl border-2 border-edu-blue/30 dark:border-edu-blue/50 shadow-sm md:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-5 h-5 text-edu-blue" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Register Student</h3>
          </div>
          <p className="text-slate-500 mb-6 text-sm">Formally provision network access for a new student identity.</p>
          <form onSubmit={handleCreateStudent} className="flex flex-col gap-3">
            <input 
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-2.5 rounded-xl font-sans outline-none focus:border-edu-blue transition-all text-sm" 
              type="text" 
              placeholder="Unique Student ID" 
              value={newStudentId} 
              onChange={(e)=>setNewStudentId(e.target.value)} 
            />
            <input 
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white px-4 py-2.5 rounded-xl font-sans outline-none focus:border-edu-blue transition-all text-sm" 
              type="text" 
              placeholder="Temporary Password" 
              value={newStudentPass} 
              onChange={(e)=>setNewStudentPass(e.target.value)} 
            />
            <button className="bg-edu-blue hover:bg-edu-blue-hover text-white py-2.5 rounded-xl font-semibold transition-all mt-1" type="submit">Deploy Account</button>
            {msg && <p className={`mt-2 text-sm ${msg.includes('Error') ? 'text-red-500' : 'text-edu-green'}`}>{msg}</p>}
          </form>
        </div>

        {/* Classes */}
        <div className="bg-white/50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800/50 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <Book className="w-5 h-5 text-slate-500" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Classes</h3>
          </div>
          <p className="text-slate-500">Manage curriculum maps and active session clusters.</p>
        </div>

        {/* Upload Notes */}
        <div className="bg-edu-coral/5 dark:bg-edu-coral/10 p-6 rounded-2xl border border-edu-coral/20 shadow-sm lg:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <FolderUp className="w-5 h-5 text-edu-coral" />
            <h3 className="text-xl font-semibold bg-gradient-to-r from-red-500 to-edu-coral bg-clip-text text-transparent">Upload Resources</h3>
          </div>
          <p className="text-slate-600 dark:text-slate-400">Distribute materials directly to the student portal notes pipeline securely.</p>
          <button className="bg-edu-coral hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-semibold transition-all mt-6">Open File Manager</button>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex w-full pb-12">
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          
          {/* Protected Routes */}
          <Route element={<ProtectedRoute requiredRole="student" redirectPath="/login" />}>
            <Route path="/student/*" element={<StudentDashboard />} />
          </Route>
          
          <Route element={<ProtectedRoute requiredRole="admin" redirectPath="/admin-login" />}>
            <Route path="/admin/*" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
