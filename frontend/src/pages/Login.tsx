import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Beaker, Lock, User, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface LoginProps {
  onLogin: (credentials: { username: string; password: string }) => Promise<void>;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onLogin(credentials);
    } catch (err: any) {
      const msg = err.response?.data?.error || err.response?.data?.message || err.message || 'Login failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const fillDemo = () => setCredentials({ username: 'admin', password: 'admin123' });

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left brand panel */}
      <div className="relative hidden lg:flex items-center justify-center overflow-hidden bg-brand-gradient text-white p-12">
        <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
        <div className="absolute -top-20 -left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/30 rounded-full blur-3xl animate-blob" style={{ animationDelay: '5s' }}></div>

        <div className="relative max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 mb-10 hover:opacity-90 transition">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
              <Beaker className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-lg">RLES</span>
          </Link>

          <h1 className="text-4xl font-display font-extrabold leading-tight">
            Welcome back.
          </h1>
          <p className="mt-3 text-brand-100/90 text-lg leading-relaxed">
            Sign in to continue managing your lab — students, experiments, assignments and marks, all in one place.
          </p>

          <div className="mt-10 space-y-4 text-sm">
            {[
              { icon: Sparkles,    text: 'One-click random assignment' },
              { icon: ShieldCheck, text: 'Secure JWT-based authentication' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-3 text-white/95">
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span>{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center shadow-glow">
              <Beaker className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-slate-900">RLES</span>
          </Link>

          <h2 className="text-3xl font-display font-bold text-slate-900">Sign in</h2>
          <p className="mt-2 text-slate-500">Use your administrator credentials to continue.</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm animate-fade-in">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  autoComplete="username"
                  value={credentials.username}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="admin"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={credentials.password}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base">
              {loading ? 'Signing in…' : (<>Sign in <ArrowRight className="w-4 h-4" /></>)}
            </button>
          </form>

          <button
            type="button"
            onClick={fillDemo}
            className="mt-4 w-full text-sm text-slate-600 hover:text-brand-700 transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Use demo credentials (admin / admin123)
          </button>

          <div className="mt-10 text-center text-sm text-slate-500">
            New here? <Link to="/" className="text-brand-700 font-medium hover:underline">Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
