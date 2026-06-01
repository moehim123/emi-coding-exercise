type AdminPlaceholderProps = {
  eventCount: number;
};

export function AdminPlaceholder({ eventCount }: AdminPlaceholderProps) {
  return (
    <section className="admin-placeholder">
      <h1>Admin view</h1>
      <p>{eventCount} repair events are already held in shared state.</p>
      <p>The tablet flow is wired first so the admin timeline can read the same event data next.</p>
    </section>
  );
} 