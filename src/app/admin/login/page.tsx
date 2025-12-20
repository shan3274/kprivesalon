'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      if (data.user) {
        router.push('/admin/dashboard');
        router.refresh();
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fdf9f3] via-[#f8f2e8] to-[#f5efe3]">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] h-96 w-96 rounded-full bg-[#c19a4a]/10 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] h-96 w-96 rounded-full bg-[#f5e6cf]/30 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="rounded-3xl border border-[#e8d9c0] bg-white/90 backdrop-blur-sm p-8 shadow-2xl">
          {/* Logo/Header */}
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold text-[#1f1a17] mb-2">
              K Privé Admin
            </h1>
            <p className="text-sm text-[#5f574f]">
              Sign in to access the dashboard
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label 
                htmlFor="email" 
                className="block text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@kprivesalon.com"
                className="w-full rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] placeholder-[#9c8d7f] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
              />
            </div>

            <div>
              <label 
                htmlFor="password" 
                className="block text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] placeholder-[#9c8d7f] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-[#9c8d7f]">
            Authorized personnel only
          </div>
        </div>
      </div>
    </div>
  );
}
