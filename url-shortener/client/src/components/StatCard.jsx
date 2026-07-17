export default function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="panel flex items-center justify-between">
      <div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
        <p className="mt-1 text-2xl font-bold">{value}</p>
      </div>
      {Icon ? <Icon className="text-emerald-700 dark:text-emerald-400" size={24} /> : null}
    </div>
  );
}
