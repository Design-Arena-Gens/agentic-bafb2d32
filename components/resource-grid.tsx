const resources = [
  {
    title: "Zero-Waste Field Guide",
    description: "Step-by-step launch playbooks for municipal, campus, and corporate programs.",
    type: "Downloadable PDF",
    linkText: "Access guide"
  },
  {
    title: "Contamination Heatmap Dashboard",
    description: "Visualize risk zones and schedule interventions with AI recommendations.",
    type: "Interactive tool",
    linkText: "View dashboard"
  },
  {
    title: "Policy Compliance Tracker",
    description: "Automate reporting for SB 1383, WRAP, and other regulatory frameworks.",
    type: "Template suite",
    linkText: "Launch toolkit"
  },
  {
    title: "Engagement Campaign Library",
    description: "Multilingual signage, social assets, and classroom kits to mobilize behavior change.",
    type: "Creative assets",
    linkText: "Preview resources"
  }
];

export function ResourceGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {resources.map((resource) => (
        <article
          key={resource.title}
          className="flex flex-col gap-4 rounded-3xl border border-brand.dark/10 bg-white p-8 shadow-card"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand.primary">{resource.type}</p>
            <h3 className="mt-2 text-xl font-semibold text-brand.dark">{resource.title}</h3>
          </div>
          <p className="text-sm text-brand.dark/70">{resource.description}</p>
          <button className="mt-auto w-fit rounded-full bg-brand.primary px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand.dark">
            {resource.linkText}
          </button>
        </article>
      ))}
    </div>
  );
}
