import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Lock, LogIn, User, Sparkles } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import ToastBanner from '../components/ToastBanner';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim()) {
      setErrorMessage('Please enter your username.');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setErrorMessage(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (demoUser) => {
    setUsername(demoUser);
    setPassword('password123');
    setErrorMessage('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
          Sign In to PrimeHaven
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Enter your credentials to access your inspections, listings, and inquiries.
        </p>
      </div>

      {errorMessage && (
        <ToastBanner type="error" message={errorMessage} onClose={() => setErrorMessage('')} />
      )}

      {/* Quick Testing Credentials Banner */}
      <div className="p-3.5 bg-stone-100/90 rounded-xl border border-stone-200/80 text-xs text-stone-600 space-y-1.5">
        <div className="flex items-center gap-1.5 font-semibold text-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
          <span>Quick Demo Testing Profiles:</span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleFillDemo('sarah_agent')}
            className="px-2 py-1 rounded bg-white hover:bg-stone-200 border border-stone-300 font-mono text-emerald-950 transition-colors cursor-pointer"
          >
            sarah_agent (Agent)
          </button>
          <button
            type="button"
            onClick={() => handleFillDemo('john_doe')}
            className="px-2 py-1 rounded bg-white hover:bg-stone-200 border border-stone-300 font-mono text-slate-800 transition-colors cursor-pointer"
          >
            john_doe (Buyer)
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">
            Username
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. sarah_agent"
              autoComplete="username"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-300 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
              Password
            </label>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full pl-10 pr-10 py-2.5 bg-white border border-stone-300 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-stone-400 hover:text-stone-600 absolute right-3 top-1/2 -translate-y-1/2 p-1"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Authenticating...</span>
            </div>
          ) : (
            <>
              <LogIn className="w-4 h-4 text-emerald-400" />
              <span>Sign In</span>
            </>
          )}
        </button>
      </form>

      {/* Footer Switch */}
      <div className="text-center text-xs text-stone-500 pt-2">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-semibold text-emerald-800 hover:underline">
          Register new account
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;
