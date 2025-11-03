import Link from "next/link";
import { ArrowRightIcon, LeafIcon, RecycleIcon, TruckIcon } from "@/components/icons";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { ImpactHighlights } from "@/components/impact-highlights";
import { ServiceCards } from "@/components/service-cards";
import { StepsTimeline } from "@/components/steps-timeline";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { ResourceGrid } from "@/components/resource-grid";

const heroStats = [
  { label: "Tons of waste diverted", value: "68,000+" },
  { label: "Communities served", value: "120+" },
  { label: "CO₂ reduced annually", value: "14,500t" }
];

export default function HomePage() {
  return (
    <PageShell>
      <header className="relative overflow-hidden rounded-4xl bg-white/80 shadow-card ring-1 ring-black/5">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand.primary via-brand.light to-white" />
        <div className="grid gap-12 p-10 sm:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:p-20">
          <div className="space-y-8">
            <Link
              href="#solutions"
              className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-brand.dark shadow backdrop-blur transition hover:bg-white/40"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand.secondary text-brand.dark">
                <LeafIcon className="h-4 w-4" />
              </span>
              Transform waste streams into circular resources
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <h1 className="text-4xl font-bold leading-tight text-brand.dark sm:text-5xl lg:text-6xl">
              Build resilient, zero-waste communities with smart diversion strategies.
            </h1>
            <p className="max-w-xl text-lg text-brand.dark/80">
              EcoCycle partners with municipalities, campuses, and enterprises to deploy intelligent waste
              routing, recycling infrastructure, and data-driven reporting that drives lasting sustainability
              impact.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-brand.dark px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand.dark/30 transition hover:-translate-y-0.5 hover:bg-brand.primary"
              >
                Schedule a strategy session
              </Link>
              <Link
                href="#resources"
                className="inline-flex items-center justify-center rounded-full border border-brand.dark/20 px-6 py-3 text-base font-semibold text-brand.dark transition hover:border-brand.dark hover:bg-white/60"
              >
                Explore zero-waste playbook
              </Link>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-md rounded-3xl bg-white/80 p-6 shadow-2xl shadow-brand.dark/20 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand.primary/10 text-brand.dark">
                  <RecycleIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand.primary">Smart Sorting Engine</p>
                  <p className="text-sm text-brand.dark/70">AI routing ensures every material finds a second life.</p>
                </div>
              </div>
              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-brand.dark/10 pt-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="text-2xl font-bold text-brand.dark">{stat.value}</dd>
                    <dt className="text-xs uppercase tracking-wide text-brand.dark/60">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </header>

      <section id="solutions" className="space-y-16">
        <SectionHeading
          eyebrow="Solutions"
          title="End-to-end waste orchestration that scales with your impact"
          description="Deploy a unified waste management stack across operations, combining on-site engagement, smart collection, and intelligent reporting."
        />
        <ImpactHighlights />
      </section>

      <section className="space-y-12">
        <SectionHeading
          eyebrow="Service Model"
          title="A tailored partnership for each stage of your sustainability journey"
          description="From baseline audits to ongoing optimization, our specialists configure programs that meet organizational goals while engaging stakeholders."
        />
        <ServiceCards />
      </section>

      <section className="overflow-hidden rounded-4xl bg-brand.dark/95 py-20 text-white">
        <div className="mx-auto max-w-6xl space-y-12 px-6">
          <SectionHeading
            eyebrow="Workflow"
            title="Transform materials with a closed-loop lifecycle"
            description="We blend boots-on-the-ground expertise with data intelligence to continually raise diversion performance."
            theme="dark"
          />
          <StepsTimeline />
        </div>
      </section>

      <section className="space-y-12">
        <SectionHeading
          eyebrow="Voices"
          title="Trusted by sustainability leaders worldwide"
          description="Cities, universities, and Fortune 500 campuses rely on EcoCycle to embed zero-waste practices into daily life."
        />
        <TestimonialsCarousel />
      </section>

      <section id="resources" className="space-y-12">
        <SectionHeading
          eyebrow="Resources"
          title="Tools to activate your team"
          description="Leverage curated playbooks, signage templates, and analytics dashboards to enable informed choices across every touchpoint."
        />
        <ResourceGrid />
      </section>

      <section id="contact" className="rounded-4xl bg-white p-10 shadow-card ring-1 ring-black/5 sm:p-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Partner with us"
              title="Let’s build your zero-waste roadmap"
              description="Share your goals and current challenges. We’ll orchestrate a tailored pilot that engages stakeholders, tracks performance, and proves ROI."
            />
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3 rounded-3xl border border-brand.dark/10 px-4 py-3">
                <TruckIcon className="h-6 w-6 text-brand.primary" />
                <div>
                  <p className="text-sm font-semibold text-brand.dark">Next-day collection launch</p>
                  <p className="text-xs text-brand.dark/70">Rapid deployment kits for multi-site rollouts</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl border border-brand.dark/10 px-4 py-3">
                <LeafIcon className="h-6 w-6 text-brand.primary" />
                <div>
                  <p className="text-sm font-semibold text-brand.dark">Circular procurement</p>
                  <p className="text-xs text-brand.dark/70">Connect with remanufacturing partners</p>
                </div>
              </div>
            </div>
          </div>
          <form className="space-y-5 rounded-3xl bg-brand.light/70 p-8 shadow-inner shadow-brand.primary/10">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand.dark" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jamie Rivera"
                  className="w-full rounded-xl border border-brand.dark/20 bg-white px-4 py-3 text-sm text-brand.dark shadow-sm transition focus:border-brand.primary focus:outline-none focus:ring-2 focus:ring-brand.primary/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand.dark" htmlFor="organization">
                  Organization
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  placeholder="City of Riverview"
                  className="w-full rounded-xl border border-brand.dark/20 bg-white px-4 py-3 text-sm text-brand.dark shadow-sm transition focus:border-brand.primary focus:outline-none focus:ring-2 focus:ring-brand.primary/20"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand.dark" htmlFor="email">
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jamie@riverview.gov"
                  className="w-full rounded-xl border border-brand.dark/20 bg-white px-4 py-3 text-sm text-brand.dark shadow-sm transition focus:border-brand.primary focus:outline-none focus:ring-2 focus:ring-brand.primary/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-brand.dark" htmlFor="locations">
                  Number of locations
                </label>
                <select
                  id="locations"
                  name="locations"
                  className="w-full appearance-none rounded-xl border border-brand.dark/20 bg-white px-4 py-3 text-sm text-brand.dark shadow-sm transition focus:border-brand.primary focus:outline-none focus:ring-2 focus:ring-brand.primary/20"
                  defaultValue="1-5"
                >
                  <option value="1-5">1-5</option>
                  <option value="6-15">6-15</option>
                  <option value="16-30">16-30</option>
                  <option value="31+">31+</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand.dark" htmlFor="focus">
                Primary focus
              </label>
              <select
                id="focus"
                name="focus"
                className="w-full appearance-none rounded-xl border border-brand.dark/20 bg-white px-4 py-3 text-sm text-brand.dark shadow-sm transition focus:border-brand.primary focus:outline-none focus:ring-2 focus:ring-brand.primary/20"
                defaultValue="Landfill diversion"
              >
                <option>Landfill diversion</option>
                <option>Organics recycling</option>
                <option>Campus engagement</option>
                <option>Regulatory compliance</option>
                <option>Zero-waste certification</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand.dark" htmlFor="notes">
                Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                placeholder="Tell us about your goals, timelines, or current challenges..."
                rows={4}
                className="w-full rounded-xl border border-brand.dark/20 bg-white px-4 py-3 text-sm text-brand.dark shadow-sm transition focus:border-brand.primary focus:outline-none focus:ring-2 focus:ring-brand.primary/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-brand.primary px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand.primary/30 transition hover:-translate-y-0.5 hover:bg-brand.dark"
            >
              Request your customized roadmap
            </button>
            <p className="text-xs text-brand.dark/60">
              By submitting, you agree to receive updates and resources. We respect your inbox and only share
              what empowers positive environmental change.
            </p>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
