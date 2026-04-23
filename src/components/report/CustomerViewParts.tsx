import type { QuoteScope, InclusionItem, ExclusionItem } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';

type Props = {
  scope: QuoteScope;
};

export function CustomerViewParts({ scope }: Props) {
  return (
    <div className="space-y-3">
      {/* Stages */}
      {scope.stages.length > 0 && (
        <div className="space-y-1">
          {scope.stages.map((stage, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-slate-600">{stage.name}</span>
              <span className="font-medium text-slate-800">{formatCurrency(stage.cost)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Inclusions */}
      {scope.inclusions.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-emerald-700 uppercase mb-1">Inclusions</p>
          <ul className="list-none space-y-0.5">
            {scope.inclusions.map((item, i) => (
              <li key={i} className="text-sm text-slate-600">✓ {typeof item === 'string' ? item : item.text}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Exclusions */}
      {scope.exclusions.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-red-600 uppercase mb-1">Exclusions</p>
          <ul className="list-none space-y-0.5">
            {scope.exclusions.map((item, i) => (
              <li key={i} className="text-sm text-slate-600">✗ {typeof item === 'string' ? item : item.text}</li>
            ))}
          </ul>
        </div>
      )}

      {/* PC Items */}
      {scope.pcItems.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-amber-700 uppercase mb-1">Prime Cost Items</p>
          <div className="space-y-1">
            {scope.pcItems.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-slate-600">{item.description}</span>
                <span className="font-medium text-slate-800">{item.allowance ? formatCurrency(item.allowance) : 'TBD'}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Photos */}
      {scope.photos && scope.photos.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {scope.photos.map((photo, i) => (
            <img key={i} src={photo} alt={`Photo ${i + 1}`} className="w-full h-24 object-cover rounded-lg" />
          ))}
        </div>
      )}
    </div>
  );
}
