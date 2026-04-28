import type { QuoteScope } from '../../types/domain';
import { formatCurrency } from '../../utils/helpers';

type Props = {
  scope: QuoteScope;
};

export function CustomerViewParts({ scope }: Props) {
  const stageCost = scope.stages.reduce((sum, stage) => sum + (stage.cost || 0), 0);
  const boqCost = (scope.parametricItems || []).reduce((sum, item) => sum + item.rate * item.quantity, 0);

  return (
    <div className="space-y-4">
      {stageCost > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Works Included</p>
          <div className="space-y-1">
            {scope.stages.map((stage, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-slate-700">{stage.name}</span>
                <span className="shrink-0 font-medium text-slate-800">{formatCurrency(stage.cost)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {boqCost > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Itemised Items</p>
          <div className="space-y-2">
            {(scope.parametricItems || []).map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <div>
                  <span className="text-slate-700">{item.label}</span>
                  <span className="ml-2 text-xs text-slate-400">{item.quantity} {item.unit}</span>
                </div>
                <span className="shrink-0 font-medium text-slate-800">{formatCurrency(item.rate * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {scope.inclusions.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-emerald-700 uppercase mb-1">Included in this quote</p>
          <ul className="list-none space-y-0.5">
            {scope.inclusions.map((item, i) => (
              <li key={i} className="text-sm text-slate-600">✓ {typeof item === 'string' ? item : item.text}</li>
            ))}
          </ul>
        </div>
      )}

      {scope.exclusions.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-red-600 uppercase mb-1">Not included in this quote</p>
          <ul className="list-none space-y-0.5">
            {scope.exclusions.map((item, i) => (
              <li key={i} className="text-sm text-slate-600">✗ {typeof item === 'string' ? item : item.text}</li>
            ))}
          </ul>
        </div>
      )}

      {scope.pcItems.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-amber-700 uppercase mb-1">Prime Cost Items (to be selected by you)</p>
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
