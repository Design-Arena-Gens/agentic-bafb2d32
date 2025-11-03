const steps = [
  {
    title: "Discovery & Diagnostics",
    description:
      "Understand baseline performance with contamination analysis, stakeholder interviews, and material mapping studies."
  },
  {
    title: "Blueprint Alignment",
    description:
      "Co-design targets across facilities, regulatory commitments, and community goals with cross-functional teams."
  },
  {
    title: "Deployment Orchestration",
    description:
      "Install signage, smart bins, and operational workflows while coordinating haulers and circular partners."
  },
  {
    title: "Measure & Optimize",
    description:
      "Run continuous improvement sprints using dashboards, AI-driven contamination alerts, and incentive programs."
  }
];

export function StepsTimeline() {
  return (
    <ol className="relative grid gap-12 sm:gap-16 lg:grid-cols-2">
      {steps.map((step, index) => (
        <li key={step.title} className="relative rounded-3xl bg-white/5 p-8">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand.secondary/20 text-lg font-semibold text-white">
            {index + 1}
          </div>
          <h3 className="text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-3 text-sm text-white/70">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
