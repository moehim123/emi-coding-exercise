import { useState } from 'react';
import type { AnnotationKind, MilestoneKind, RepairEvent } from '../../lib/types';
import { useNow } from '../../hooks/useNow';
import { AnnotationActions } from './AnnotationActions';
import { AnnotationModal } from './AnnotationModal';
import { MilestoneTile } from './MilestoneTile';
import { RecentEntries } from './RecentEntries';
import {
  canLogAnnotations,
  formatElapsed,
  getAnnotationEntries,
  MILESTONE_DEFINITIONS,
  totalDowntimeMinutes,
} from '../../features/repair-event/model';

type TabletViewProps = {
  event: RepairEvent;
  onStampMilestone: (kind: MilestoneKind) => void;
  onAddAnnotation: (kind: AnnotationKind, text: string) => void;
  onStartNewRepair: () => void;
};

export function TabletView({ event, onStampMilestone, onAddAnnotation, onStartNewRepair }: TabletViewProps) {
  const now = useNow();
  const [activeModalKind, setActiveModalKind] = useState<AnnotationKind | null>(null);
  const annotations = getAnnotationEntries(event);
  const totalDowntime = totalDowntimeMinutes(event);
  const elapsedLabel = event.status === 'Completed' && totalDowntime !== null ? `${totalDowntime} min` : formatElapsed(event, now);

  return (
    <section className="tablet-page">
      <section className="repair-hero">
        <div>
          <div className="repair-title-row">
            <span className={`status-pill status-${event.status.toLowerCase()}`}>{event.status}</span>
            <h1>{event.asset} eHydraulic</h1>
          </div>
          <p>Registered by {event.registeredBy} · Workshop Area 4</p>
        </div>

        <div className="elapsed-card">
          <span>{event.status === 'Completed' ? 'Total downtime' : 'Elapsed time'}</span>
          <strong>{elapsedLabel}</strong>
        </div>
      </section>

      <section className="milestone-row" aria-label="Repair milestones">
        {MILESTONE_DEFINITIONS.map((definition) => (
          <MilestoneTile
            definition={definition}
            event={event}
            key={definition.kind}
            onStamp={() => onStampMilestone(definition.kind)}
          />
        ))}
      </section>

      <section className="log-area">
        <h2 className="section-label">Log data</h2>
        <AnnotationActions disabled={!canLogAnnotations(event)} onAdd={setActiveModalKind} />
      </section>

      <section className="recent-area">
        <div className="section-header-line">
          <h2 className="section-label">Recent entries</h2>
          {annotations.length > 0 ? <span>{annotations.length} logged</span> : null}
        </div>
        <RecentEntries entries={annotations} />
      </section>

      {event.status === 'Completed' ? (
        <div className="completed-actions">
          <button className="primary-button" onClick={onStartNewRepair} type="button">
            Start a new repair
          </button>
        </div>
      ) : null}

      {activeModalKind ? (
        <AnnotationModal
          kind={activeModalKind}
          onClose={() => setActiveModalKind(null)}
          onSave={(text) => {
            onAddAnnotation(activeModalKind, text);
            setActiveModalKind(null);
          }}
        />
      ) : null}
    </section>
  );
}