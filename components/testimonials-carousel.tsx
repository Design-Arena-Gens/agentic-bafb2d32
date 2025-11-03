const testimonials = [
  {
    quote:
      "EcoCycle’s data insights cut our landfill waste nearly in half while making sustainability a daily conversation across campus.",
    name: "Dr. Amina Patel",
    role: "Chief Sustainability Officer, Cascadia University",
    impact: "48% landfill diversion in 12 months"
  },
  {
    quote:
      "Their team orchestrated multilingual outreach that empowered residents and small businesses to participate enthusiastically.",
    name: "Diego Martinez",
    role: "Zero Waste Director, City of Arroyo",
    impact: "18,000 households onboarded"
  },
  {
    quote:
      "The circular procurement marketplace helped us close the loop with local manufacturers and document compliance with ease.",
    name: "Maya Chen",
    role: "VP of Operations, Pacifica Tech Parks",
    impact: "$2.4M materials recovered"
  }
];

export function TestimonialsCarousel() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {testimonials.map((testimonial) => (
        <figure
          key={testimonial.name}
          className="flex h-full flex-col justify-between rounded-3xl border border-brand.dark/10 bg-white p-8 shadow-card"
        >
          <blockquote className="text-sm text-brand.dark/80">{testimonial.quote}</blockquote>
          <figcaption className="mt-6 space-y-1 text-sm">
            <p className="font-semibold text-brand.dark">{testimonial.name}</p>
            <p className="text-brand.dark/60">{testimonial.role}</p>
            <p className="text-brand.primary">{testimonial.impact}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
