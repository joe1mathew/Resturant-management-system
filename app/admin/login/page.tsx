'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const cleanUsername = username.trim();
    if (!cleanUsername || !password) {
      setError('Enter both your admin username and password.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUsername, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Login failed. Please try again.');
      router.replace('/admin/dashboard');
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-surface text-on-surface flex items-center justify-center px-4 py-12 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(195,154,74,0.13),transparent_55%)]" />
      <section className="relative w-full max-w-md rounded-2xl border border-white/10 bg-surface-container-low/95 p-6 shadow-2xl shadow-black/40 sm:p-9">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <span className="material-symbols-outlined text-[25px]">admin_panel_settings</span>
          </div>
          <div>
            <p className="font-label-md text-label-md uppercase tracking-[.2em] text-primary">Nocturne &amp; Nectar</p>
            <h1 className="mt-1 font-headline-sm text-headline-sm text-on-surface">Admin sign in</h1>
          </div>
        </div>

        <p className="mb-7 text-sm leading-6 text-on-surface-variant">Sign in to manage products, inventory, orders, and payments.</p>

        <form className="space-y-5" onSubmit={submit}>
          <label className="flex flex-col gap-2">
            <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">Admin username</span>
            <input
              autoComplete="username"
              className="rounded-lg border border-white/10 bg-surface-container-lowest px-4 py-3 text-on-surface outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
              name="username"
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter your username"
              required
              value={username}
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">Admin password</span>
            <span className="relative">
              <input
                autoComplete="current-password"
                className="w-full rounded-lg border border-white/10 bg-surface-container-lowest px-4 py-3 pr-16 text-on-surface outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                name="password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
              />
              <button
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-3 my-auto h-9 px-2 text-xs font-medium uppercase tracking-wider text-on-surface-variant hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
          </label>

          {error && <p aria-live="polite" className="rounded-lg border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p>}

          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 font-label-lg text-label-lg uppercase tracking-wider text-on-primary transition hover:bg-primary-fixed disabled:cursor-wait disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting && <span aria-hidden="true" className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>}
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 border-t border-white/10 pt-5 text-center text-xs leading-5 text-on-surface-variant">Authorized administrators only · Secure server session</p>
      </section>
    </main>
  );
}
