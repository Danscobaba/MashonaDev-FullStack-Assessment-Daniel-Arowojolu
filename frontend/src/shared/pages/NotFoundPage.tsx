import { Link } from 'react-router-dom';

import { routePaths } from '@/shared/config/routes';
import { BrandMark } from '@/shared/ui/BrandMark';

const NotFoundPage = () => {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-xl shadow-slate-200/60 backdrop-blur-sm">
        <BrandMark />

        <div className="mt-8 space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
            404
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
            This page does not exist yet.
          </h1>
          <p className="text-sm leading-6 text-slate-500 md:text-base">
            The new structure is in place, but this route has not been implemented. Return to the authentication flow and keep building from there.
          </p>
        </div>

        <Link
          className="mt-8 inline-flex items-center justify-center rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          to={routePaths.auth.login}
        >
          Go to login
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
