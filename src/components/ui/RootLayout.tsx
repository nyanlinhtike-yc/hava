import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';

export default function RootLayout() {
  const { t } = useTranslation();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="px-4 py-3 flex items-center justify-between border-b border-gray-100 bg-white">
        <h1 className="text-lg font-semibold tracking-tight text-primary-bg">{t('app.name')}</h1>
        <button
          type="button"
          onClick={handleSignOut}
          className="
            text-sm text-gray-500 hover:text-gray-900 transition-colors
            focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded
            px-2 py-1
          "
        >
          {user?.email ? 'Sign out' : 'Sign out'}
        </button>
      </header>
      
      <div className="flex-1 pb-20">
        <Outlet />
      </div>

      {/* Bottom Tab Bar */}
      <nav className="fixed bottom-0 w-full border-t border-gray-100 bg-white px-6 py-3 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.02)]">
        <div className="mx-auto flex max-w-md justify-between items-center">
          <Link
            to="/home"
            className={`flex flex-col items-center gap-1 transition-colors ${
              location.pathname.startsWith('/home') ? 'text-primary-bg' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          
          <Link
            to="/community"
            className={`flex flex-col items-center gap-1 transition-colors ${
              location.pathname.startsWith('/community') ? 'text-primary-bg' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
            <span className="text-[10px] font-medium">Community</span>
          </Link>

          <Link
            to="/analytics"
            className={`flex flex-col items-center gap-1 transition-colors ${
              location.pathname.startsWith('/analytics') ? 'text-primary-bg' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
            </svg>
            <span className="text-[10px] font-medium">Progress</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
