import { useState, type FormEvent } from 'react';
import { useAuth } from '@/hooks/useAuth';

type Mode = 'sign-up' | 'sign-in';

export default function AuthPage() {
  const { signUp, signIn } = useAuth();
  const [mode, setMode] = useState<Mode>('sign-up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSignUp = mode === 'sign-up';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim() || submitting) return;

    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    const result = isSignUp
      ? await signUp(email.trim(), password)
      : await signIn(email.trim(), password);

    setSubmitting(false);

    if (result.error) {
      setError(result.error);
    } else if (isSignUp && 'needsEmailVerification' in result && result.needsEmailVerification) {
      setSuccessMsg('Account created! Please check your email to verify your account.');
      setEmail('');
      setPassword('');
    }
    // On success, onAuthStateChange in AuthProvider updates session,
    // GuestGuard redirects to /home — no manual navigation needed
  }


  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="w-full max-w-sm space-y-6">
        {/* Branding */}
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-bold text-primary-bg tracking-tight">Hava</h1>
          <p className="text-sm text-gray-500">Build momentum, not just streaks.</p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl bg-white border border-gray-100 shadow-sm px-5 py-6 space-y-4">
          {/* Error banner */}
          {error && (
            <div role="alert" className="rounded-lg bg-red-50 border border-red-100 px-3 py-2">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Success banner */}
          {successMsg && (
            <div role="alert" className="rounded-lg bg-green-50 border border-green-100 px-3 py-2">
              <p className="text-sm text-green-600">{successMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="
                  w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm
                  placeholder:text-gray-400
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action focus-visible:border-transparent
                "
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                required
                minLength={6}
                className="
                  w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm
                  placeholder:text-gray-400
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action focus-visible:border-transparent
                "
              />
            </div>

            <button
              type="submit"
              disabled={!email.trim() || !password.trim() || submitting}
              className="
                w-full rounded-lg py-2.5 text-sm font-semibold text-white
                bg-primary-bg hover:bg-primary-bg/90
                transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed
                focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action
              "
            >
              {submitting ? 'Please wait…' : isSignUp ? 'Sign up' : 'Sign in'}
            </button>
          </form>

        </div>

        {/* Mode toggle */}
        <p className="text-center text-sm text-gray-500">
          {isSignUp ? 'Already have an account?' : 'New to Hava?'}{' '}
          <button
            type="button"
            onClick={() => {
              setMode(isSignUp ? 'sign-in' : 'sign-up');
              setError(null);
              setSuccessMsg(null);
            }}
            className="font-medium text-primary-bg hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </p>
      </div>
    </main>
  );
}
