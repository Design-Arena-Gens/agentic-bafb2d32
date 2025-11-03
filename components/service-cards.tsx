const services = [
  {
    name: "Circularity Blueprint",
    summary:
      "Material audits, stakeholder workshops, and zero-waste action maps to anchor executive alignment and investment.",
    deliverables: ["Facility walk-through audit", "Material flow modeling", "ROI and compliance benchmarking"]
  },
  {
    name: "Smart Operations",
    summary:
      "Connected bins, dynamic routing, and performance dashboards that adapt to peak seasons and evolving waste streams.",
    deliverables: ["IoT sensor deployment", "Collection partner coordination", "Live KPI reporting & insights"]
  },
  {
    name: "Culture & Compliance",
    summary:
      "Immersive training, signage, and certification tracking that keeps teams informed, proud, and audit-ready.",
    deliverables: ["On-site activation events", "Multilingual communications kit", "Policy alignment tracker"]
  }
];

export function ServiceCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {services.map((service) => (
        <article
          key={service.name}
          className="flex flex-col gap-5 rounded-3xl border border-brand.dark/10 bg-white p-8 shadow-card transition hover:-translate-y-1 hover:shadow-2xl"
        >
          <div>
            <h3 className="text-xl font-semibold text-brand.dark">{service.name}</h3>
            <p className="mt-3 text-sm text-brand.dark/70">{service.summary}</p>
          </div>
          <ul className="space-y-2 text-sm text-brand.dark/80">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-brand.primary" />
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
