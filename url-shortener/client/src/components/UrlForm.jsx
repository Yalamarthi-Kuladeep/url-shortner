import { Link2, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';

export default function UrlForm({ onSubmit, loading }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const submit = async (values) => {
    await onSubmit({
      originalUrl: values.originalUrl,
      customAlias: values.customAlias || undefined,
      expiryDate: values.expiryDate || undefined
    });
    reset();
  };

  return (
    <form className="panel space-y-4" onSubmit={handleSubmit(submit)}>
      <div className="flex items-center gap-2">
        <Link2 size={18} className="text-emerald-700 dark:text-emerald-400" />
        <h2 className="text-lg font-semibold">Create Short URL</h2>
      </div>
      <div>
        <input
          className="input"
          placeholder="https://example.com/very-long-url"
          {...register('originalUrl', {
            required: 'URL is required',
            pattern: {
              value: /^https?:\/\/.+/i,
              message: 'Enter a valid URL with http or https'
            }
          })}
        />
        {errors.originalUrl ? <p className="mt-1 text-sm text-red-600">{errors.originalUrl.message}</p> : null}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          className="input"
          placeholder="Custom alias optional"
          {...register('customAlias', {
            pattern: {
              value: /^[a-zA-Z0-9_-]{3,32}$/,
              message: 'Alias must be 3-32 valid characters'
            }
          })}
        />
        <input className="input" type="datetime-local" {...register('expiryDate')} />
      </div>
      {errors.customAlias ? <p className="text-sm text-red-600">{errors.customAlias.message}</p> : null}
      <button className="btn-primary w-full sm:w-auto" disabled={loading}>
        <Plus size={16} />
        {loading ? 'Creating...' : 'Create'}
      </button>
    </form>
  );
}
