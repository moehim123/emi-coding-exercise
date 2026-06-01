import type { Entry, MilestoneKind, RepairEvent } from '../../lib/types';
import { formatTime, getMilestoneEntry, totalDowntimeMinutes } from './model';

export type MetricTone = 'good' | 'warning' | 'danger' | 'empty';

export type RepairMetric = {
  label: string;
  value: number | null;
  unit: 'min';
  tone: MetricTone;
  icon: string;
};

type MetricDefinition = {
  label: string;
  start: MilestoneKind;
  end: MilestoneKind;
  goodMax: number;
  warningMax: number;
  icon: string;
};

const milestoneLabels: Record<MilestoneKind, string> = {
  StartBreakdown: 'Breakdown',
  ArrivedAtMachine: 'Arrival',
  ProblemIdentified: 'Diagnosis',
  StartRepair: 'Start Repair',
  RepairComplete: 'Repair Complete',
  ReturnToService: 'Release',
};

const metricDefinitions: readonly MetricDefinition[] = [
  {
    label: 'Response time',
    start: 'StartBreakdown',
    end: 'ArrivedAtMachine',
    goodMax: 10,
    warningMax: 20,
    icon: '◴',
  },
  {
    label: 'Diagnosis time',
    start: 'ArrivedAtMachine',
    end: 'ProblemIdentified',
    goodMax: 15,
    warningMax: 30,
    icon: '⌕',
  },
  {
    label: 'Repair time',
    start: 'StartRepair',
    end: 'RepairComplete',
    goodMax: 45,
    warningMax: 90,
    icon: '🔧',
  },
  {
    label: 'Total downtime',
    start: 'StartBreakdown',
    end: 'ReturnToService',
    goodMax: 60,
    warningMax: 120,
    icon: '⌁',
  },
];

export function calculateRepairMetrics(event: RepairEvent): RepairMetric[] {
  return metricDefinitions.map((definition) => {
    const value = durationMinutes(event, definition.start, definition.end);

    return {
      label: definition.label,
      value,
      unit: 'min',
      tone: metricTone(value, definition.goodMax, definition.warningMax),
      icon: definition.icon,
    };
  });
}

export function getChronologicalEntries(event: RepairEvent) {
  return [...event.entries].sort((first, second) => {
    return new Date(first.at).getTime() - new Date(second.at).getTime();
  });
}

export function getEntryLabel(entry: Entry) {
  if (entry.type === 'milestone') {
    return milestoneLabels[entry.kind];
  }

  return entry.kind;
}

export function getEntryDetail(entry: Entry) {
  if (entry.type === 'annotation') {
    return entry.text;
  }

  return `${milestoneLabels[entry.kind]} captured by ${entry.by}`;
}

export function getTimelineKindClass(entry: Entry) {
  return entry.kind.toLowerCase();
}

export function getCardMetricLabel(event: RepairEvent) {
  if (event.status === 'Completed') {
    return `${totalDowntimeMinutes(event) ?? 0} min total`;
  }

  const lastEntry = getLastEntry(event);

  if (!lastEntry) {
    return 'not started';
  }

  return `last tap ${formatTime(lastEntry.at)}`;
}

export function orderAdminEvents(events: RepairEvent[], currentEventId: string) {
  return [...events].sort((first, second) => {
    const firstIsCurrent = first.id === currentEventId && first.status !== 'Completed';
    const secondIsCurrent = second.id === currentEventId && second.status !== 'Completed';

    if (firstIsCurrent) {
      return -1;
    }

    if (secondIsCurrent) {
      return 1;
    }

    return new Date(second.registeredAt).getTime() - new Date(first.registeredAt).getTime();
  });
}

export function getLastEntry(event: RepairEvent) {
  return [...event.entries].sort((first, second) => {
    return new Date(second.at).getTime() - new Date(first.at).getTime();
  })[0];
}

function durationMinutes(event: RepairEvent, start: MilestoneKind, end: MilestoneKind) {
  const startEntry = getMilestoneEntry(event, start);
  const endEntry = getMilestoneEntry(event, end);

  if (!startEntry || !endEntry) {
    return null;
  }

  const duration = new Date(endEntry.at).getTime() - new Date(startEntry.at).getTime();

  return Math.max(0, Math.round(duration / 60000));
}

function metricTone(value: number | null, goodMax: number, warningMax: number): MetricTone {
  if (value === null) {
    return 'empty';
  }

  if (value <= goodMax) {
    return 'good';
  }

  if (value <= warningMax) {
    return 'warning';
  }

  return 'danger';
}

