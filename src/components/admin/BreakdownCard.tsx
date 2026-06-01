import type { RepairEvent } from '../../lib/types';
import { getCardMetricLabel } from '../../features/repair-event/metrics';

type BreakdownCardProps = {
  event: RepairEvent;
  isCurrent: boolean;
  isSelected: boolean;
  onSelect: () => void;
};

export function BreakdownCard({ event, isCurrent, isSelected, onSelect }: BreakdownCardProps) {
  const className = [
    'breakdown-card',
    isSelected ? 'breakdown-card-selected' : '',
    isCurrent ? 'breakdown-card-current' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={className} onClick={onSelect} type="button">
      <div className="breakdown-card-topline">
        <span className="breakdown-id">{event.id}</span>
        <span className={`admin-status-pill admin-status-${event.status.toLowerCase()}`}>{event.status}</span>
      </div>

      <strong>{event.asset}</strong>

      <div className="breakdown-system">
        <span>{getSystemIcon(event.system)}</span>
        <span>{event.system} System</span>
      </div>

      <small>{getCardMetricLabel(event)}</small>
    </button>
  );
}

function getSystemIcon(system: string) {
  const normalizedSystem = system.toLowerCase();

  if (normalizedSystem.includes('hydraulic')) {
    return '⚙';
  }

  if (normalizedSystem.includes('electrical')) {
    return '⚡';
  }

  return '◊';
} 