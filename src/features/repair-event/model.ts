import type { AnnotationKind, Entry, MilestoneKind, RepairEvent } from '../../lib/types';
import { MILESTONE_SEQUENCE } from '../../lib/types';

export type MilestoneTone = 'red' | 'orange' | 'gold' | 'green';

export type MilestoneDefinition = {
  kind: MilestoneKind;
  number: number;
  title: string;
  compactTitle: string;
  eventLabel: string;
  icon: string;
  tone: MilestoneTone;
};

export type AnnotationDefinition = {
  kind: AnnotationKind;
  label: string;
  icon: string;
};

export type MilestoneEntry = Extract<Entry, { type: 'milestone' }>;
export type AnnotationEntry = Extract<Entry, { type: 'annotation' }>;

const MILESTONE_META = {
  StartBreakdown: {
    title: 'Start Breakdown',
    compactTitle: 'Start Breakdown',
    eventLabel: 'Breakdown reported',
    icon: '↪',
    tone: 'red',
  },
  ArrivedAtMachine: {
    title: 'Arrived at Machine',
    compactTitle: 'Arrived at Machine',
    eventLabel: 'Technician arrived',
    icon: '⌕',
    tone: 'orange',
  },
  ProblemIdentified: {
    title: 'Problem Identified',
    compactTitle: 'Problem Identified',
    eventLabel: 'Problem identified',
    icon: '⚙',
    tone: 'gold',
  },
  StartRepair: {
    title: 'Start Repair',
    compactTitle: 'Start Repair',
    eventLabel: 'Repair started',
    icon: '🔧',
    tone: 'orange',
  },
  RepairComplete: {
    title: 'Repair Complete',
    compactTitle: 'Repair Compl.',
    eventLabel: 'Repair complete',
    icon: '✓',
    tone: 'green',
  },
  ReturnToService: {
    title: 'Return to Service',
    compactTitle: 'Return to Service',
    eventLabel: 'Returned to service',
    icon: '⇥',
    tone: 'green',
  },
} satisfies Record<MilestoneKind, Omit<MilestoneDefinition, 'kind' | 'number'>>;

export const MILESTONE_DEFINITIONS: readonly MilestoneDefinition[] = MILESTONE_SEQUENCE.map((kind, index) => ({
  kind,
  number: index + 1,
  ...MILESTONE_META[kind],
}));

export const ANNOTATION_DEFINITIONS: readonly AnnotationDefinition[] = [
  {
    kind: 'Finding',
    label: 'Add Finding',
    icon: '⌕',
  },
  {
    kind: 'Action',
    label: 'Add Action',
    icon: '⚒',
  },
  {
    kind: 'Part',
    label: 'Add Part',
    icon: '≡',
  },
  {
    kind: 'Note',
    label: 'Add Note',
    icon: '▤',
  },
];

const timeFormatter = new Intl.DateTimeFormat('en-AU', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function createFreshRepairEvent(eventOffset: number, registeredBy: string): RepairEvent {
  return {
    id: `RE-${2400 + eventOffset}`,
    asset: 'CAT 793F #12',
    system: 'Hydraulic',
    registeredBy,
    registeredAt: new Date().toISOString(),
    status: 'Active',
    entries: [],
  };
}

export function getMilestoneEntry(event: RepairEvent, kind: MilestoneKind) {
  return event.entries.find(
    (entry): entry is MilestoneEntry => entry.type === 'milestone' && entry.kind === kind,
  );
}

export function getNextMilestone(event: RepairEvent) {
  return MILESTONE_SEQUENCE.find((kind) => !getMilestoneEntry(event, kind)) ?? null;
}

export function hasMilestone(event: RepairEvent, kind: MilestoneKind) {
  return Boolean(getMilestoneEntry(event, kind));
}

export function canLogAnnotations(event: RepairEvent) {
  return hasMilestone(event, 'StartBreakdown') && !hasMilestone(event, 'ReturnToService');
}

export function getAnnotationEntries(event: RepairEvent) {
  return event.entries
    .filter((entry): entry is AnnotationEntry => entry.type === 'annotation')
    .sort((first, second) => new Date(second.at).getTime() - new Date(first.at).getTime());
}

export function formatTime(isoDate: string) {
  return timeFormatter.format(new Date(isoDate));
}

export function formatElapsed(event: RepairEvent, now: Date) {
  const startEntry = getMilestoneEntry(event, 'StartBreakdown');

  if (!startEntry) {
    return '00:00';
  }

  const endEntry = getMilestoneEntry(event, 'ReturnToService');
  const endTime = endEntry ? new Date(endEntry.at) : now;
  const elapsedSeconds = Math.max(0, Math.floor((endTime.getTime() - new Date(startEntry.at).getTime()) / 1000));
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  return `${padTime(minutes)}:${padTime(seconds)}`;
}

export function totalDowntimeMinutes(event: RepairEvent) {
  const startEntry = getMilestoneEntry(event, 'StartBreakdown');
  const endEntry = getMilestoneEntry(event, 'ReturnToService');

  if (!startEntry || !endEntry) {
    return null;
  }

  return Math.round((new Date(endEntry.at).getTime() - new Date(startEntry.at).getTime()) / 60000);
}

export function getMilestoneEventLabel(kind: MilestoneKind) {
  return MILESTONE_META[kind].eventLabel;
}

function padTime(value: number) {
  return String(value).padStart(2, '0');
}

