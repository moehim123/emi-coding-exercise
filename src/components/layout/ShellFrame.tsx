import type { ReactNode } from 'react';
import type { ViewMode } from '../../lib/viewMode';

type ShellFrameProps = {
  viewMode: ViewMode;
  children: ReactNode;
};

export function ShellFrame({ viewMode, children }: ShellFrameProps) {
  return (
    <main className={`app-shell app-shell-${viewMode}`}>
      <section className="product-surface">{children}</section>
    </main>
  );
}