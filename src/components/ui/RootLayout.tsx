import { Outlet, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';

export default function RootLayout() {
  const { t } = useTranslation();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-primary-bg px-4 py-3 text-white flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">{t('app.name')}</h1>
        <button
          type="button"
          onClick={handleSignOut}
          className="
            text-sm text-white/70 hover:text-white transition-colors
            focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-action rounded
            px-2 py-1
          "
        >
          {user?.email ?? 'Sign out'}
        </button>
      </header>
      <Outlet />
    </div>
  );
}
