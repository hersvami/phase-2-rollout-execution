import { AlertTriangle, CheckCircle2, Plus, X } from 'lucide-react';
import { getCategoryById } from '../../utils/categories/extended';

type Props = {
  categoryId: string;
  label?: string;
  confidence?: number;
  sourceLabel?: string;
  added: boolean;
  blockedReason?: string;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
};

export function CategoryCard({ categoryId, label, confidence, sourceLabel, added, blockedReason, onAdd, onRemove }: Props) {
  const category = getCategoryById(categoryId);
  const displayLabel = label || category?.label || categoryId;
  const icon = category?.icon || '📦';
  const isWarning = !!blockedReason;

  return (
    <div className={`rounded-lg border p-3 ${added ? 'border-emerald-200 bg-emerald-50' : isWarning ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white'}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span>{icon}</span>
            <span className="font-medium text-sm text-slate-900 truncate">{displayLabel}</span>
          </div>
          {confidence !== undefined && confidence > 0 && (
            <div className="mt-1 flex items-center gap-2">
              <div className="h-1.5 w-16 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full rounded-full bg-blue-500" style={{ width: `${Math.round(confidence * 100)}%` }} />
              </div>
              <span className="text-xs text-slate-500">{Math.round(confidence * 100)}%</span>
            </div>
          )}
          {sourceLabel && <p className="mt-0.5 text-xs text-slate-400">Related to {sourceLabel}</p>}
          {isWarning && (
            <p className="mt-1 flex items-start gap-1 text-xs text-amber-700">
              <AlertTriangle className="h-3 w-3 mt-0.5 shrink-0" />
              <span>{blockedReason}</span>
            </p>
          )}
        </div>

        {added ? (
          <button onClick={() => onRemove(categoryId)} className="shrink-0 rounded-lg bg-red-100 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-200 flex items-center gap-1">
            <X className="h-3 w-3" /> Remove
          </button>
        ) : (
          <button
            onClick={() => onAdd(categoryId)}
            className={`shrink-0 rounded-lg px-2 py-1 text-xs font-medium flex items-center gap-1 ${isWarning ? 'bg-amber-200 text-amber-800 hover:bg-amber-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
          >
            {isWarning ? <AlertTriangle className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
            {isWarning ? 'Add Anyway' : 'Add'}
          </button>
        )}
      </div>

      {added && (
        <div className="mt-2 flex items-center gap-1 text-xs text-emerald-700">
          <CheckCircle2 className="h-3 w-3" /> Added to scope
        </div>
      )}
    </div>
  );
}
