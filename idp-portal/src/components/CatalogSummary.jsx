export default function CatalogSummary({ total, healthy, warnings, critical }) {
  const stats = [
    { label: 'Total Components', value: total },
    { label: 'Healthy', value: healthy },
    { label: 'Warnings', value: warnings },
    { label: 'Critical', value: critical },
  ];

  return (
    <section className="summary-grid">
      {stats.map((item) => (
        <article key={item.label} className="stat-card">
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </article>
      ))}
    </section>
  );
}
