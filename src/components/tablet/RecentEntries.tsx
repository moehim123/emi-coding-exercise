import type { AnnotationEntry } from '../../features/repair-event/model';
import { formatTime } from '../../features/repair-event/model';

type RecentEntriesProps = {
  entries: AnnotationEntry[];
};

export function RecentEntries({ entries }: RecentEntriesProps) {
  if (entries.length === 0) {
    return (
      <div className="empty-recent-entries">
        <span>↺</span>
        <strong>No entries recorded yet</strong>
        <p>Complete the first milestone to begin logging data.</p>
      </div>
    );
  }

  return (
    <div className="recent-entry-list">
      {entries.map((entry) => (
        <article className={`recent-entry recent-entry-${entry.kind.toLowerCase()}`} key={`${entry.kind}-${entry.at}`}>
          <div className="recent-entry-icon">{getEntryIcon(entry.kind)}</div>
          <div>
            <div className="recent-entry-meta">
              <strong>{formatTime(entry.at)} {entry.kind}</strong>
              <span>{entry.by}</span>
            </div>
            <p>{entry.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function getEntryIcon(kind: AnnotationEntry['kind']) {
  if (kind === 'Finding') {
    return '⌕';
  }

  if (kind === 'Action') {
    return '⚒';
  }

  if (kind === 'Part') {
    return '≡';
  }

  return '▤';
}