import { BarChart3, Calendar, Copy, Pencil, QrCode, Trash2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import QRCode from 'react-qr-code';
import { Link } from 'react-router-dom';
import { formatDate, toDateTimeLocal } from '../utils/date.js';

export default function UrlCard({ url, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [expiryDate, setExpiryDate] = useState(toDateTimeLocal(url.expiryDate));

  const copy = async () => {
    await navigator.clipboard.writeText(url.shortUrl);
    toast.success('Copied to clipboard');
  };

  const save = async () => {
    await onUpdate(url.id, { expiryDate: expiryDate || null });
    setEditing(false);
  };

  return (
    <article className="panel grid gap-4 lg:grid-cols-[1fr_112px]">
      <div className="min-w-0 space-y-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={url.shortUrl} target="_blank" rel="noreferrer" className="break-all text-lg font-semibold text-emerald-700 dark:text-emerald-400">
              {url.shortUrl}
            </a>
            {url.isExpired ? <span className="rounded bg-red-100 px-2 py-1 text-xs font-semibold text-red-700 dark:bg-red-950 dark:text-red-300">Expired</span> : null}
          </div>
          <p className="mt-1 break-all text-sm text-zinc-500 dark:text-zinc-400">{url.originalUrl}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
          <span className="inline-flex items-center gap-1">
            <BarChart3 size={15} />
            {url.clicks} clicks
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar size={15} />
            {formatDate(url.expiryDate)}
          </span>
        </div>
        {editing ? (
          <div className="flex flex-wrap gap-2">
            <input className="input max-w-xs" type="datetime-local" value={expiryDate} onChange={(event) => setExpiryDate(event.target.value)} />
            <button className="btn-primary" onClick={save}>
              Save
            </button>
            <button className="btn-secondary" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={copy}>
            <Copy size={16} />
            Copy
          </button>
          <button className="btn-secondary" onClick={() => setEditing((value) => !value)}>
            <Pencil size={16} />
            Expiry
          </button>
          <Link className="btn-secondary" to={`/analytics/${url.id}`}>
            <QrCode size={16} />
            Analytics
          </Link>
          <button className="btn-secondary text-red-600 dark:text-red-400" onClick={() => onDelete(url.id)}>
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>
      <div className="flex items-center justify-start lg:justify-center">
        <div className="rounded-md border border-zinc-200 bg-white p-2">
          <QRCode value={url.shortUrl} size={96} />
        </div>
      </div>
    </article>
  );
}
