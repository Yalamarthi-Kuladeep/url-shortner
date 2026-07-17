import { BarChart3, Link as LinkIcon, Search, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import Pagination from '../components/Pagination.jsx';
import StatCard from '../components/StatCard.jsx';
import UrlCard from '../components/UrlCard.jsx';
import UrlForm from '../components/UrlForm.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { urlApi } from '../services/api.js';
import { getApiErrorMessage } from '../utils/apiError.js';

export default function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [search, setSearch] = useState('');
  const [expired, setExpired] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const debouncedSearch = useDebounce(search);

  const fetchUrls = async (page = pagination.page) => {
    setLoading(true);
    try {
      const [{ data: listData }, { data: statsData }] = await Promise.all([
        urlApi.list({ page, limit: pagination.limit, search: debouncedSearch || undefined, expired: expired || undefined }),
        urlApi.stats()
      ]);
      setUrls(listData.data.urls);
      setPagination(listData.meta);
      setStats(statsData.data.stats);
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Could not load dashboard'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls(1);
  }, [debouncedSearch, expired]);

  const createUrl = async (payload) => {
    try {
      setCreating(true);
      await urlApi.create(payload);
      toast.success('Short URL created');
      await fetchUrls(1);
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Could not create URL'));
    } finally {
      setCreating(false);
    }
  };

  const deleteUrl = async (id) => {
    if (!window.confirm('Delete this short URL?')) return;

    try {
      await urlApi.remove(id);
      toast.success('URL deleted');
      await fetchUrls();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Delete failed'));
    }
  };

  const updateUrl = async (id, payload) => {
    try {
      await urlApi.update(id, payload);
      toast.success('URL updated');
      await fetchUrls();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Update failed'));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-300">Create links, monitor clicks, and manage expiration from one place.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total URLs" value={stats?.totalUrls ?? 0} icon={LinkIcon} />
        <StatCard label="Total Clicks" value={stats?.totalClicks ?? 0} icon={BarChart3} />
        <StatCard label="Active URLs" value={stats?.activeUrls ?? 0} icon={Timer} />
        <StatCard label="Expired URLs" value={stats?.expiredUrls ?? 0} icon={Timer} />
      </div>

      <UrlForm onSubmit={createUrl} loading={creating} />

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 text-zinc-400" size={16} />
            <input className="input pl-9" placeholder="Search by URL or alias" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
          <select className="input sm:max-w-48" value={expired} onChange={(event) => setExpired(event.target.value)}>
            <option value="">All URLs</option>
            <option value="false">Active</option>
            <option value="true">Expired</option>
          </select>
        </div>

        {loading ? <LoadingSkeleton rows={3} /> : null}
        {!loading && urls.length === 0 ? <div className="panel text-center text-zinc-600 dark:text-zinc-300">No URLs found.</div> : null}
        {!loading && urls.length > 0 ? (
          <div className="space-y-3">
            {urls.map((url) => (
              <UrlCard key={url.id} url={url} onDelete={deleteUrl} onUpdate={updateUrl} />
            ))}
          </div>
        ) : null}

        {pagination.pages > 1 ? <Pagination page={pagination.page} pages={pagination.pages} onPageChange={fetchUrls} /> : null}
      </section>
    </div>
  );
}
