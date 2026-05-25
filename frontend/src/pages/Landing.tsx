import React from 'react';
import { Link } from 'react-router-dom';
import {
  Beaker, Users, Shuffle, Award, ShieldCheck, BarChart3,
  ArrowRight, CheckCircle2, Sparkles
} from 'lucide-react';

const GithubIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.97 3.22 9.18 7.69 10.67.56.1.77-.24.77-.54 0-.27-.01-1.16-.02-2.1-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.58 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.56.23 2.71.11 3 .72.79 1.16 1.8 1.16 3.03 0 4.34-2.63 5.29-5.14 5.57.4.34.76 1.02.76 2.06 0 1.49-.01 2.69-.01 3.06 0 .3.2.65.78.54 4.47-1.49 7.68-5.7 7.68-10.67C23.25 5.48 18.27.5 12 .5Z"/>
  </svg>
);

const features = [
  { icon: Users,       title: 'Student Roster',      desc: 'Maintain students by USN and name with quick search and inline edits.' },
  { icon: Beaker,      title: 'Experiment Catalog',  desc: 'Define your lab experiments once and reuse them across batches.' },
  { icon: Shuffle,     title: 'Fair Random Assign',  desc: 'One-click fair distribution of experiments to students — no manual juggling.' },
  { icon: Award,       title: 'Marks & Grades',      desc: 'Record write-up, execution, viva — totals & grade bands compute automatically.' },
  { icon: BarChart3,   title: 'Live Dashboard',      desc: 'See counts, averages and distribution at a glance from a single screen.' },
  { icon: ShieldCheck, title: 'JWT-Secured',         desc: 'Stateless authentication keeps your data accessible only to staff.' },
];

const steps = [
  { n: '01', title: 'Add students & experiments', desc: 'Build your roster and the list of experiments your batch will perform.' },
  { n: '02', title: 'Generate assignments',       desc: 'Hit one button — every student gets a fair, randomized experiment.' },
  { n: '03', title: 'Record marks',               desc: 'Enter scores; totals, averages and the dashboard update in real time.' },
];

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav */}
      <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-white/70 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center shadow-glow">
              <Beaker className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-slate-900">RLES</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition">Features</a>
            <a href="#how" className="hover:text-slate-900 transition">How it works</a>
            <a href="#faq" className="hover:text-slate-900 transition">FAQ</a>
          </nav>
          <Link to="/login" className="btn-primary text-sm">
            Sign In <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-brand-soft"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-brand-300/40 blur-3xl animate-blob -z-10"></div>
        <div className="absolute -top-10 right-0 w-96 h-96 rounded-full bg-blue-300/40 blur-3xl animate-blob -z-10" style={{ animationDelay: '4s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-brand-100 text-brand-700 text-xs font-semibold mb-6 shadow-sm animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            Designed for lab coordinators
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 animate-slide-up">
            Run your lab,{' '}
            <span className="gradient-text">randomized & recorded</span>.
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            RLES assigns experiments to students fairly, tracks marks across write-up,
            execution and viva, and keeps every detail one click away.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/login" className="btn-primary px-6 py-3 text-base">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#features" className="btn-secondary px-6 py-3 text-base">
              Explore Features
            </a>
          </div>

          <div className="mt-6 text-xs text-slate-500">
            Demo credentials available · No card needed
          </div>

          {/* Mock dashboard preview */}
          <div className="mt-16 relative max-w-5xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="absolute -inset-x-8 -bottom-8 -top-2 bg-gradient-to-tr from-brand-200/40 to-blue-200/40 blur-2xl rounded-3xl -z-10"></div>
            <div className="rounded-2xl border border-slate-200 bg-white shadow-card-hover overflow-hidden text-left">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span className="ml-3 text-xs text-slate-500">app.rles · /dashboard</span>
              </div>
              <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Students',    value: '128', tone: 'from-brand-500 to-indigo-500' },
                  { label: 'Experiments', value: '24',  tone: 'from-emerald-500 to-teal-500' },
                  { label: 'Assignments', value: '128', tone: 'from-blue-500 to-cyan-500' },
                  { label: 'Avg Marks',   value: '78.4', tone: 'from-amber-500 to-orange-500' },
                ].map((c, i) => (
                  <div key={i} className="rounded-xl border border-slate-100 p-4">
                    <div className={`text-2xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r ${c.tone}`}>{c.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{c.label}</div>
                  </div>
                ))}
              </div>
              <div className="px-6 pb-6">
                <div className="h-24 rounded-xl bg-gradient-to-r from-brand-50 via-indigo-50 to-blue-50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid-pattern opacity-50"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="badge-brand">Features</span>
            <h2 className="section-title mt-3">Everything a lab coordinator needs</h2>
            <p className="section-sub">A focused toolkit — nothing more, nothing less.</p>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="card-hover group">
                  <div className="w-11 h-11 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center mb-4 group-hover:bg-brand-gradient group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-slate-900">{f.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="badge-brand">Workflow</span>
            <h2 className="section-title mt-3">From roster to results in three steps</h2>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
            {steps.map((s, i) => (
              <div key={i} className="card-hover relative">
                <div className="text-5xl font-display font-extrabold gradient-text leading-none">{s.n}</div>
                <h3 className="mt-3 font-display font-semibold text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-ish callout */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-brand-gradient text-white p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold">Ready to ditch the spreadsheet?</h2>
                <p className="mt-3 text-brand-100 leading-relaxed">
                  Sign in with the demo account and try a full lab cycle in under a minute.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  'One-click fair random assignment',
                  'Automatic totals and grade bands',
                  'Real-time dashboard statistics',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/95">
                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
                <Link to="/login" className="inline-flex items-center gap-2 mt-4 px-5 py-3 bg-white text-brand-700 rounded-xl font-semibold hover:bg-brand-50 transition shadow-card">
                  Sign In Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-gradient flex items-center justify-center">
              <Beaker className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-semibold text-slate-700">RLES</span>
            <span>· © {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#how" className="hover:text-slate-900">Workflow</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 inline-flex items-center gap-1.5">
              <GithubIcon className="w-4 h-4" /> Source
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
