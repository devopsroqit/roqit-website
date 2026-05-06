import { Star } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    quote:
      "With ROQIT, we finally have visibility on everything — driver behavior, route efficiency, even carbon data. It's like mission control for our logistics.",
    name: "Jonathan Barkl",
    title: "Co-founder & CEO, Olectra Greentech",
    initials: "JB",
    gradient: "from-blue-500 to-cyan-500",
    stars: 5,
  },
  {
    quote:
      "The predictive maintenance alerts alone have saved us significant downtime. Our fleet availability has gone up by over 20% since deploying ROQIT.",
    name: "Meera Krishnamurthy",
    title: "Head of Fleet Operations, KETO",
    initials: "MK",
    gradient: "from-purple-500 to-indigo-500",
    stars: 5,
  },
  {
    quote:
      "ROQIT's ESG reporting module made our compliance process 10x faster. We went from manual spreadsheets to automated reports in under two weeks.",
    name: "Rahul Sehgal",
    title: "Sustainability Director, ETO Motors",
    initials: "RS",
    gradient: "from-green-500 to-emerald-500",
    stars: 5,
  },
  {
    quote:
      "Integrating ROQIT with our existing ERP took just days. The open API approach is a breath of fresh air compared to other enterprise solutions we've tried.",
    name: "Ananya Patel",
    title: "CTO, Thunderplus",
    initials: "AP",
    gradient: "from-orange-500 to-amber-500",
    stars: 5,
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`py-24 bg-gray-50 dark:bg-slate-800 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-primary/10 text-primary ring-1 ring-inset ring-primary/20 mb-6">
            Customer Success
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight"
            data-testid="text-testimonials-title"
          >
            Trusted by industry leaders
          </h2>
          <p
            className="text-xl text-slate-600 dark:text-slate-300"
            data-testid="text-testimonials-description"
          >
            See how ROQIT is transforming fleet and asset operations across industries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6" data-testid="testimonials-grid">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-400 text-amber-400"
                    data-testid={`star-${index}-${i}`}
                  />
                ))}
              </div>

              <blockquote
                className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed mb-8"
                data-testid={`testimonial-quote-${index}`}
              >
                "{t.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white text-sm font-bold">{t.initials}</span>
                </div>
                <div>
                  <div
                    className="font-semibold text-slate-900 dark:text-white"
                    data-testid={`testimonial-name-${index}`}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-sm text-slate-500 dark:text-slate-400"
                    data-testid={`testimonial-title-${index}`}
                  >
                    {t.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
