import React, { useState } from 'react';
import { Croissant, Lock, Mail, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AuthModal() {
  const { isAuthOpen, setIsAuthOpen, loginUser } = useStore();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isAuthOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const displayName =
      mode === 'signup' ? name.trim() : email.split('@')[0].replace(/[._-]/g, ' ');
    loginUser({
      name: displayName.replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email.trim(),
    });
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#26140A]/55 p-4 backdrop-blur-xs"
      onClick={() => setIsAuthOpen(false)}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-[#FFF8F0] p-7 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsAuthOpen(false)}
          aria-label="Close login modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#3D2314] shadow-xs hover:bg-[#F7D6E0] cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7D6E0] text-[#3D2314]">
            <Croissant className="h-6 w-6" />
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#3D2314]">
            {mode === 'login' ? 'Welcome Back' : 'Join Sweet Crumbs'}
          </h2>
          <p className="mt-1 text-xs text-[#5C3824]">
            {mode === 'login'
              ? 'Sign in to access saved treats and faster checkout.'
              : 'Create an account for birthday cake reminders & sweet rewards.'}
          </p>
        </div>

        {/* Mode Switch */}
        <div className="mt-5 grid grid-cols-2 rounded-full bg-[#F5EBDC] p-1">
          {['login', 'signup'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setMode(tab);
                setError('');
              }}
              className={`rounded-full py-2 text-xs font-bold transition cursor-pointer ${
                mode === tab
                  ? 'bg-[#3D2314] text-[#FFF8F0] shadow-xs'
                  : 'text-[#5C3824]'
              }`}
            >
              {tab === 'login' ? 'Login' : 'Sign Up'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3D2314]">
                Full Name
              </label>
              <div className="flex items-center gap-2 rounded-2xl border border-[#EADBC8] bg-white px-3.5 py-2.5 focus-within:border-[#C89552]">
                <User className="h-4 w-4 text-[#C89552]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className="w-full bg-transparent text-sm text-[#3D2314] outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3D2314]">
              Email Address
            </label>
            <div className="flex items-center gap-2 rounded-2xl border border-[#EADBC8] bg-white px-3.5 py-2.5 focus-within:border-[#C89552]">
              <Mail className="h-4 w-4 text-[#C89552]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm text-[#3D2314] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#3D2314]">
              Password
            </label>
            <div className="flex items-center gap-2 rounded-2xl border border-[#EADBC8] bg-white px-3.5 py-2.5 focus-within:border-[#C89552]">
              <Lock className="h-4 w-4 text-[#C89552]" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-[#3D2314] outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-[#FDECEC] px-3 py-2 text-xs font-medium text-[#B42318]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#3D2314] py-3 text-sm font-semibold text-[#FFF8F0] transition hover:bg-[#5C3824] cursor-pointer"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
