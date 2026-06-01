import type { RepairEvent } from '../../lib/types';
import { formatTime } from '../../features/repair-event/model';
import {
  getChronologicalEntries,
  getEntryDetail,
  getEntryLabel,
  getTimelineKindClass,
} from '../../features/repair-event/metrics';

type TimelineTableProps = {
  event: RepairEvent;
};

export function TimelineTable({ event }: TimelineTableProps) {
  const entries = getChronologicalEntries(event);

  return (
    <section className="admin-panel timeline-panel">
      <div className="admin-panel-heading">
        <h2>Repair timeline</h2>
        <button className="admin-export-button" type="button">
          ⇩ Export log
        </button>
      </div>

      <table className="admin-timeline-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Event</th>
            <th>Detail</th>
          </tr>
        </thead>

        <tbody>
          {entries.length === 0 ? (
            <tr>
              <td colSpan={3}>No timeline entries yet.</td>
            </tr>
          ) : (
            entries.map((entry) => (
              <tr key={`${entry.type}-${entry.kind}-${entry.at}`}>
                <td>{formatTime(entry.at)}</td>
                <td>
                  <span className={`timeline-badge timeline-badge-${getTimelineKindClass(entry)}`}>
                    {getEntryLabel(entry)}
                  </span>
                </td>
                <td>{getEntryDetail(entry)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}