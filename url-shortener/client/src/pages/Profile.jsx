import { Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { formatDate } from '../utils/date.js';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Profile</h1>
      <section className="panel space-y-4">
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-emerald-100 p-3 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <User size={24} />
          </div>
          <div>
            <p className="text-lg font-semibold">{user?.name}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Member since {formatDate(user?.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-200">
          <Mail size={16} />
          {user?.email}
        </div>
      </section>
    </div>
  );
}
