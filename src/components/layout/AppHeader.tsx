import type { ViewMode } from '../../lib/viewMode';

type AppHeaderProps = {
  viewMode: ViewMode;
  onViewModeChange: (viewMode: ViewMode) => void;
};

const viewModes: readonly ViewMode[] = ['tablet', 'admin'];

export function AppHeader({ viewMode, onViewModeChange }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="emi-logo" aria-label="EMI3.0">
        <span className="emi-sun" />
        <strong>EMI3.0</strong>
      </div>

      <div className="view-switch" aria-label="Choose view">
        {viewModes.map((mode) => (
          <button
            aria-pressed={viewMode === mode}
            className={viewMode === mode ? 'view-switch-button view-switch-button-active' : 'view-switch-button'}
            key={mode}
            onClick={() => onViewModeChange(mode)}
            type="button"
          >
            {mode === 'tablet' ? 'Tablet' : 'Admin'}
          </button>
        ))}
      </div>

      <div className="header-actions" aria-label="User controls">
        <span>♧</span>
        <span>⚙</span>
        <span className="user-avatar">JS</span>
      </div>
    </header>
  );
}