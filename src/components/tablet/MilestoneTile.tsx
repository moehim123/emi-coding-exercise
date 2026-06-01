import type { RepairEvent } from '../../lib/types';
import {
  formatTime,
  getMilestoneEntry,
  getNextMilestone,
  type MilestoneDefinition,
} from '../../features/repair-event/model';

type MilestoneTileProps = {
  definition: MilestoneDefinition;
  event: RepairEvent;
  onStamp: () => void;
};

export function MilestoneTile({ definition, event, onStamp }: MilestoneTileProps) {
  const stampedEntry = getMilestoneEntry(event, definition.kind);
  const isStamped = Boolean(stampedEntry);
  const isNext = event.status !== 'Completed' && getNextMilestone(event) === definition.kind;
  const tileState = isStamped ? 'stamped' : isNext ? 'next' : 'locked';

  return (
    <article className="milestone-item">
      <button
        className={`milestone-tile milestone-${definition.tone} milestone-${tileState}`}
        disabled={!isNext}
        onClick={onStamp}
        type="button"
      >
        <span className="milestone-check">{isStamped ? '✓' : definition.icon}</span>
        <strong>{definition.number}</strong>
        <span>{definition.compactTitle}</span>
      </button>

      <div className="milestone-meta">
        {stampedEntry ? (
          <>
            <span>{formatTime(stampedEntry.at)}</span>
            <span>{stampedEntry.by}</span>
          </>
        ) : isNext ? (
          <span className="next-tap-label">Tap next</span>
        ) : (
          <span>Locked</span>
        )}
      </div>
    </article>
  );
}