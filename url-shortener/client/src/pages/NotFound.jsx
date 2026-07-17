import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">404</p>
      <h1 className="mt-2 text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-300">The page you are looking for does not exist or has moved.</p>
      <Link className="btn-primary mt-6" to="/">
        Go home
      </Link>
    </div>
  );
}
