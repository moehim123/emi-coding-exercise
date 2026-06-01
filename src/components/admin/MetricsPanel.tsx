import type { RepairEvent } from '../../lib/types';
import { calculateRepairMetrics, type RepairMetric } from '../../features/repair-event/metrics';

type MetricsPanelProps = {
  event: RepairEvent;
};

export function MetricsPanel({ event }: MetricsPanelProps) {
  const metrics = calculateRepairMetrics(event);
  const totalDowntime = metrics.find((metric) => metric.label === 'Total downtime');
  const showAlert = totalDowntime?.tone === 'danger' || event.status !== 'Completed';

  return (
    <aside className="metrics-column">
      <section className="admin-panel metrics-panel">
        <h2>Auto-metrics</h2>

        <div className="metric-list">
          {metrics.map((metric) => (
            <MetricRow key={metric.label} metric={metric} />
          ))}
        </div>

        {showAlert ? (
          <div className="sla-alert">
            <strong>△ SLA alert</strong>
            <p>Downtime uses 60 minutes as good and 120 minutes as over-target for critical assets.</p>
          </div>
        ) : null}
      </section>

      <button className="supervisor-action" type="button">
        <span>
          <strong>Supervisor action</strong>
          Escalate Event
        </span>
        <span>☞</span>
      </button>
    </aside>
  );
}

function MetricRow({ metric }: { metric: RepairMetric }) {
  return (
    <article className={`metric-row metric-row-${metric.tone}`}>
      <div>
        <span>{metric.label}</span>
        <strong>{metric.value ?? '-'}</strong>
        <small>{metric.value === null ? 'pending' : metric.unit}</small>
      </div>
      <span className="metric-icon">{metric.icon}</span>
    </article>
  );
}