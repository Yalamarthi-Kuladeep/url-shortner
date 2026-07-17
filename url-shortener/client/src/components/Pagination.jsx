import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, pages, onPageChange }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <button className="btn-secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <ChevronLeft size={16} />
        Prev
      </button>
      <span className="text-sm text-zinc-600 dark:text-zinc-300">
        Page {page} of {pages}
      </span>
      <button className="btn-secondary" disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
        Next
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
