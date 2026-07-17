import { ArrowLeft, BarChart3, Calendar, Copy, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import QRCode from 'react-qr-code';
import { Link, useParams } from 'react-router-dom';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import StatCard from '../components/StatCard.jsx';
import { urlApi } from '../services/api.js';
import { getApiErrorMessage } from '../utils/apiError.js';
import { formatDate } from '../utils/date.js';

export default function Analytics() {
  const { id } = useParams();
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    urlApi
      .analytics(id)
      .then(({ data }) => setUrl(data.data.url))
      .catch((error) => toast.error(getApiErrorMessage(error, 'Analytics unavailable')))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <LoadingSkeleton rows={2} />;
  }

  if (!url) {
    return <div className="panel">URL not found.</div>;
  }

  const copy = async () => {
    await navigator.clipboard.writeText(url.shortUrl);
    toast.success('Copied to clipboard');
  };

  return (
    <div className="space-y-6">
      <Link className="btn-secondary w-fit" to="/dashboard">
        <ArrowLeft size={16} />
        Back
      </Link>

      <div>
        <h1 className="break-all text-3xl font-bold">{url.shortUrl}</h1>
        <p className="mt-1 break-all text-zinc-600 dark:text-zinc-300">{url.originalUrl}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Clicks" value={url.clicks} icon={BarChart3} />
        <StatCard label="Created" value={formatDate(url.createdAt)} icon={Calendar} />
        <StatCard label="Expires" value={formatDate(url.expiryDate)} icon={Calendar} />
      </div>

      <section className="panel grid gap-6 md:grid-cols-[160px_1fr] md:items-center">
        <div className="w-fit rounded-md border border-zinc-200 bg-white p-3">
          <QRCode value={url.shortUrl} size={136} />
        </div>
        <div className="space-y-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">Share this QR code or copy the short link for campaigns and profile pages.</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn-secondary" onClick={copy}>
              <Copy size={16} />
              Copy
            </button>
            <a className="btn-primary" href={url.shortUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={16} />
              Open
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
