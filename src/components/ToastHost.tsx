import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

function Icon({ type }: { type: 'success' | 'info' | 'error' }) {
  if (type === 'success') return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
  if (type === 'error') return <XCircle className="w-5 h-5 text-rose-600" />;
  return <Info className="w-5 h-5 text-sky-600" />;
}

export default function ToastHost() {
  const { toasts, remove } = useToast();

  return (
    <div className="fixed z-[100] right-4 top-20 flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
      {toasts.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => remove(t.id)}
          className="text-left bg-white border border-slate-200 shadow-soft rounded-2xl px-4 py-3 flex gap-3 items-start hover:shadow-softHover transition"
        >
          <Icon type={t.type} />
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-900">
              {t.type === 'success'
                ? 'Success'
                : t.type === 'error'
                  ? 'Error'
                  : 'Info'}
            </div>
            <div className="text-sm text-slate-600">{t.message}</div>
          </div>
        </button>
      ))}
    </div>
  );
}

