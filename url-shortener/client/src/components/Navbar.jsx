import { BarChart3, Link as LinkIcon, LogOut, Moon, Sun, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="rounded-md bg-emerald-700 p-2 text-white dark:bg-emerald-500 dark:text-zinc-950">
            <LinkIcon size={18} />
          </span>
          ShortStack
        </Link>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <NavLink className="btn-secondary hidden sm:inline-flex" to="/dashboard">
                <BarChart3 size={16} />
                Dashboard
              </NavLink>
              <NavLink className="btn-secondary" to="/profile" aria-label="Profile">
                <User size={16} />
              </NavLink>
              <button className="btn-secondary" onClick={handleLogout} aria-label="Sign out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link className="btn-secondary" to="/login">
                Login
              </Link>
              <Link className="btn-primary" to="/register">
                Register
              </Link>
            </>
          )}
          <button className="btn-secondary" onClick={() => setDark((value) => !value)} aria-label="Toggle dark mode">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
