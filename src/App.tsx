import './App.css';
import { AdminView } from './components/admin/AdminView';
import { AppHeader } from './components/layout/AppHeader';
import { ShellFrame } from './components/layout/ShellFrame';
import { TabletView } from './components/tablet/TabletView';
import { useRepairEvents } from './features/repair-event/useRepairEvents';
import type { ViewMode } from './lib/viewMode';
import { useState } from 'react';

const CURRENT_USER = 'J Smith';

export function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('tablet');
  const repairEvents = useRepairEvents(CURRENT_USER);

  return (
    <ShellFrame viewMode={viewMode}>
      <AppHeader viewMode={viewMode} onViewModeChange={setViewMode} />

      {viewMode === 'tablet' ? (
        <TabletView
          event={repairEvents.currentEvent}
          onAddAnnotation={repairEvents.addAnnotation}
          onStampMilestone={repairEvents.stampMilestone}
          onStartNewRepair={repairEvents.startNewRepair}
        />
      ) : (
        <AdminView events={repairEvents.events} currentEventId={repairEvents.currentEventId} />
      )}
    </ShellFrame>
  );
}