import { useEffect, useMemo, useState } from 'react';
import type { RepairEvent } from '../../lib/types';
import { orderAdminEvents } from '../../features/repair-event/metrics';
import { BreakdownCard } from './BreakdownCard';
import { MetricsPanel } from './MetricsPanel';
import { TimelineTable } from './TimelineTable';

type AdminViewProps = {
  events: RepairEvent[];
  currentEventId: string;
};

export function AdminView({ events, currentEventId }: AdminViewProps) {
  const orderedEvents = useMemo(() => orderAdminEvents(events, currentEventId), [events, currentEventId]);
  const defaultSelectedId = orderedEvents[0]?.id ?? '';
  const [selectedEventId, setSelectedEventId] = useState(defaultSelectedId);

  useEffect(() => {
    const selectedEventStillExists = orderedEvents.some((event) => event.id === selectedEventId);

    if (!selectedEventStillExists && defaultSelectedId) {
      setSelectedEventId(defaultSelectedId);
    }
  }, [defaultSelectedId, orderedEvents, selectedEventId]);

  const selectedEvent = events.find((event) => event.id === selectedEventId) ?? orderedEvents[0];

  if (!selectedEvent) {
    return (
      <section className="admin-page">
        <h1>Breakdowns</h1>
        <p>No repair events available.</p>
      </section>
    );
  }

  return (
    <section className="admin-page">
      

      <div className="admin-title-row">
        <h1>Breakdowns</h1>
        <span>{events.length} active records</span>
      </div>

      <section className="admin-card-row" aria-label="Breakdown records">
        {orderedEvents.map((event) => (
          <BreakdownCard
            event={event}
            isCurrent={event.id === currentEventId && event.status !== 'Completed'}
            isSelected={event.id === selectedEvent.id}
            key={event.id}
            onSelect={() => setSelectedEventId(event.id)}
          />
        ))}
      </section>

      <section className="admin-detail-layout">
        <TimelineTable event={selectedEvent} />
        <MetricsPanel event={selectedEvent} />
      </section>
    </section>
  );
}