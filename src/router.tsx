import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import RootLayout from '@/components/ui/RootLayout';

// ── Lazy page imports ──────────────────────────────────────────────────────

const AuthPage = lazy(() => import('@/pages/onboarding/AuthPage'));
const HomePage = lazy(() => import('@/pages/home/HomePage'));
const CommunityPage = lazy(() => import('@/pages/community/CommunityPage'));
const AnalyticsPage = lazy(() => import('@/pages/analytics/AnalyticsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

// ── Shared loader ──────────────────────────────────────────────────────────

function FullPageSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface">
      <div className="w-8 h-8 border-2 border-primary-bg/30 border-t-primary-bg rounded-full animate-spin" />
    </div>
  );
}

function Suspended({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<FullPageSpinner />}>{children}</Suspense>;
}

// ── Route guards ───────────────────────────────────────────────────────────

function AuthGuard() {
  const { session, loading } = useAuth();

  if (loading) return <FullPageSpinner />;
  if (!session) return <Navigate to="/" replace />;

  return <Outlet />;
}

function GuestGuard() {
  const { session, loading } = useAuth();

  if (loading) return <FullPageSpinner />;
  if (session) return <Navigate to="/home" replace />;

  return <Outlet />;
}

// ── Router ─────────────────────────────────────────────────────────────────

export const router = createBrowserRouter([
  {
    // Auth page — no RootLayout, no auth required
    element: <GuestGuard />,
    children: [
      {
        index: true,
        element: (
          <Suspended>
            <AuthPage />
          </Suspended>
        ),
      },
    ],
  },
  {
    // Authenticated routes — share RootLayout
    element: <RootLayout />,
    children: [
      {
        element: <AuthGuard />,
        children: [
          {
            path: 'home',
            element: (
              <Suspended>
                <HomePage />
              </Suspended>
            ),
          },
          {
            path: 'community',
            element: (
              <Suspended>
                <CommunityPage />
              </Suspended>
            ),
          },
          {
            path: 'analytics',
            element: (
              <Suspended>
                <AnalyticsPage />
              </Suspended>
            ),
          },
          {
            path: '*',
            element: (
              <Suspended>
                <NotFoundPage />
              </Suspended>
            ),
          },
        ],
      },
    ],
  },
]);
