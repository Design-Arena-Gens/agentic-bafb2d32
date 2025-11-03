const highlights = [
  {
    title: "Circular diversion analytics",
    description:
      "Real-time dashboards track contamination, capture rates, and greenhouse gas reductions across every stream.",
    metric: "42%",
    metricLabel: "Average landfill reduction year one"
  },
  {
    title: "Resident engagement programs",
    description:
      "Digital signage and gamified education drive sustained adoption with multilingual learning sequences.",
    metric: "87%",
    metricLabel: "Participation in clean sort challenges"
  },
  {
    title: "Smart fleet optimization",
    description:
      "Sensor-enabled routing minimizes miles traveled and integrates with renewable fuels for cleaner collections.",
    metric: "28%",
    metricLabel: "Route emissions avoided"
  }
];

export function ImpactHighlights() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {highlights.map((item) => (
        <article
          key={item.title}
          className="relative flex flex-col gap-6 rounded-3xl border border-brand.dark/10 bg-white p-8 shadow-card"
        >
          <div>
            <h3 className="text-xl font-semibold text-brand.dark">{item.title}</h3>
            <p className="mt-3 text-sm text-brand.dark/70">{item.description}</p>
          </div>
          <div className="mt-auto">
            <p className="text-4xl font-bold text-brand.primary">{item.metric}</p>
            <p className="text-xs uppercase tracking-wide text-brand.dark/60">{item.metricLabel}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
