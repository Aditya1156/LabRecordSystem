import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, BarChart3, Users, Beaker, ClipboardList, Award, Menu, X } from 'lucide-react';

interface NavbarProps {
  onLogout: () => void;
}

const navItems = [
  { path: '/dashboard',   label: 'Dashboard',   icon: BarChart3 },
  { path: '/students',    label: 'Students',    icon: Users },
  { path: '/experiments', label: 'Experiments', icon: Beaker },
  { path: '/assignments', label: 'Assignments', icon: ClipboardList },
  { path: '/marks',       label: 'Marks',       icon: Award },
];

const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isActive = (p: string) => location.pathname === p;

  return (
    <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center shadow-glow">
                <Beaker className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-slate-900 hidden sm:block">RLES</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition
                      ${active
                        ? 'text-brand-700 bg-brand-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute -bottom-px left-3 right-3 h-0.5 bg-brand-gradient rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-3 mr-2">
              <div className="w-8 h-8 rounded-full bg-brand-gradient flex items-center justify-center text-white text-sm font-semibold">A</div>
              <div className="text-sm">
                <div className="font-medium text-slate-800 leading-tight">admin</div>
                <div className="text-xs text-slate-500 leading-tight">Administrator</div>
              </div>
            </div>
            <button onClick={onLogout} className="btn-ghost text-sm" title="Sign out">
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden btn-ghost p-2"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-4 grid gap-1 animate-fade-in">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition
                    ${active ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100'}`}
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
