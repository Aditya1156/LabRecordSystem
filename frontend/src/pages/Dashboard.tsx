import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users, Beaker, ClipboardList, Award,
  TrendingUp, ArrowUpRight, Activity, Sparkles
} from "lucide-react";
import { studentsAPI, experimentsAPI, assignmentsAPI, marksAPI } from "../services/api";

interface DashboardStats {
  totalStudents: number;
  totalExperiments: number;
  totalAssignments: number;
  averageMarks: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    totalExperiments: 0,
    totalAssignments: 0,
    averageMarks: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { fetchDashboardStats(); }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError("");
      const [students, experiments, assignments, marks] = await Promise.all([
        studentsAPI.getAll(),
        experimentsAPI.getAll(),
        assignmentsAPI.getAll(),
        marksAPI.getStatistics()
      ]);
      setStats({
        totalStudents: students.length,
        totalExperiments: experiments.length,
        totalAssignments: assignments.length,
        averageMarks: marks.averageTotal || 0,
      });
    } catch (e) {
      setError("Failed to load dashboard statistics");
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { title: "Students",         value: stats.totalStudents,    icon: Users,         tone: 'from-brand-500 to-indigo-500',   path: '/students' },
    { title: "Experiments",      value: stats.totalExperiments, icon: Beaker,        tone: 'from-emerald-500 to-teal-500',   path: '/experiments' },
    { title: "Assignments",      value: stats.totalAssignments, icon: ClipboardList, tone: 'from-blue-500 to-cyan-500',      path: '/assignments' },
    { title: "Avg Marks",        value: stats.averageMarks.toFixed(1), icon: Award,  tone: 'from-amber-500 to-orange-500',   path: '/marks' },
  ];

  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-3 w-20 bg-slate-200 rounded mb-4"></div>
            <div className="h-8 w-16 bg-slate-200 rounded mb-3"></div>
            <div className="h-3 w-24 bg-slate-100 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero */}
      <div className="relative rounded-3xl bg-brand-gradient text-white p-8 md:p-10 overflow-hidden shadow-glow">
        <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-blob"></div>
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 backdrop-blur px-2.5 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Overview
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">
              Welcome back, admin
            </h1>
            <p className="mt-2 text-brand-100/90 max-w-xl">
              Here's a snapshot of your lab — students, experiments, assignments and average performance.
            </p>
          </div>
          <Link to="/assignments" className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-5 py-3 rounded-xl shadow-card hover:shadow-card-hover transition self-start">
            Generate Assignments <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <Link to={c.path} key={i} className="card-hover group block">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{c.title}</p>
                  <p className={`mt-2 text-3xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r ${c.tone}`}>
                    {c.value}
                  </p>
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.tone} text-white flex items-center justify-center shadow-glow`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-slate-500 group-hover:text-brand-700 transition">
                View details <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Lower grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display font-semibold text-slate-900">Quick Actions</h2>
              <p className="text-sm text-slate-500">Jump straight into the most common workflows.</p>
            </div>
            <TrendingUp className="w-5 h-5 text-brand-500" />
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            <Link to="/students" className="group rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-card p-4 transition">
              <Users className="w-5 h-5 text-brand-600 mb-2" />
              <div className="font-semibold text-slate-900">Add Student</div>
              <div className="text-xs text-slate-500 mt-0.5">Manage your roster</div>
            </Link>
            <Link to="/experiments" className="group rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-card p-4 transition">
              <Beaker className="w-5 h-5 text-emerald-600 mb-2" />
              <div className="font-semibold text-slate-900">New Experiment</div>
              <div className="text-xs text-slate-500 mt-0.5">Define lab work</div>
            </Link>
            <Link to="/assignments" className="group rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-card p-4 transition">
              <ClipboardList className="w-5 h-5 text-blue-600 mb-2" />
              <div className="font-semibold text-slate-900">Assign Randomly</div>
              <div className="text-xs text-slate-500 mt-0.5">Fair distribution</div>
            </Link>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-slate-900">System Status</h2>
            <Activity className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="space-y-4">
            <Row label="API Connection" value={<span className="badge-success">Operational</span>} />
            <Row label="Data Freshness" value={<span className="text-sm text-slate-700">Real-time</span>} />
            <Row label="Mode" value={<span className="badge-brand">Mock Backend</span>} />
            <Row label="Last Activity" value={<span className="text-sm text-slate-700">Just now</span>} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm text-slate-500">{label}</span>
    {value}
  </div>
);

export default Dashboard;
