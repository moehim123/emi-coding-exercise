import { useState } from 'react';
import { SEED_EVENTS } from '../../lib/seed';
import type { AnnotationKind, Entry, MilestoneKind, RepairEvent } from '../../lib/types';
import { canLogAnnotations, createFreshRepairEvent, getNextMilestone } from './model';

type RepairEventsState = {
  events: RepairEvent[];
  currentEventId: string;
};

function createInitialState(currentUser: string): RepairEventsState {
  const currentEvent = createFreshRepairEvent(SEED_EVENTS.length + 1, currentUser);

  return {
    events: [currentEvent, ...SEED_EVENTS],
    currentEventId: currentEvent.id,
  };
}

export function useRepairEvents(currentUser: string) {
  const [state, setState] = useState<RepairEventsState>(() => createInitialState(currentUser));

  const fallbackEvent = state.events[0] ?? createFreshRepairEvent(0, currentUser);
  const currentEvent = state.events.find((event) => event.id === state.currentEventId) ?? fallbackEvent;

  const stampMilestone = (kind: MilestoneKind) => {
    setState((existingState) => ({
      ...existingState,
      events: existingState.events.map((event) => {
        if (event.id !== existingState.currentEventId || event.status === 'Completed') {
          return event;
        }

        if (getNextMilestone(event) !== kind) {
          return event;
        }

        const milestoneEntry: Entry = {
          type: 'milestone',
          kind,
          at: new Date().toISOString(),
          by: currentUser,
        };

        return {
          ...event,
          status: kind === 'ReturnToService' ? 'Completed' : 'Active',
          entries: [...event.entries, milestoneEntry],
        };
      }),
    }));
  };

  const addAnnotation = (kind: AnnotationKind, text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    setState((existingState) => ({
      ...existingState,
      events: existingState.events.map((event) => {
        if (event.id !== existingState.currentEventId || !canLogAnnotations(event)) {
          return event;
        }

        const annotationEntry: Entry = {
          type: 'annotation',
          kind,
          at: new Date().toISOString(),
          by: currentUser,
          text: trimmedText,
        };

        return {
          ...event,
          entries: [...event.entries, annotationEntry],
        };
      }),
    }));
  };

  const startNewRepair = () => {
    setState((existingState) => {
      const nextEvent = createFreshRepairEvent(existingState.events.length + 1, currentUser);

      return {
        events: [nextEvent, ...existingState.events],
        currentEventId: nextEvent.id,
      };
    });
  };

  return {
    events: state.events,
    currentEvent,
    currentEventId: state.currentEventId,
    stampMilestone,
    addAnnotation,
    startNewRepair,
  };
}