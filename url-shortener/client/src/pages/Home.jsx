import { ArrowRight, BarChart3, Clock, QrCode } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import StatCard from '../components/StatCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <section className="space-y-6 py-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">MERN URL Shortener</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">ShortStack</h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
          Create secure short links, manage custom aliases, set expiry dates, generate QR codes, and track link performance from one dashboard.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link className="btn-primary" to="/register">
            Start free
            <ArrowRight size={16} />
          </Link>
          <Link className="btn-secondary" to="/login">
            Login
          </Link>
        </div>
      </section>

      <section className="grid gap-3">
        <StatCard label="Fast redirects" value="302" icon={ArrowRight} />
        <StatCard label="Analytics-ready" value="Clicks" icon={BarChart3} />
        <StatCard label="Expiring links" value="TTL" icon={Clock} />
        <StatCard label="QR support" value="Built in" icon={QrCode} />
      </section>
    </div>
  );
}
