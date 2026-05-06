import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import dashboardOverview from "@assets/Dashboard1_1764843573700.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function CtaSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`relative py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 overflow-hidden transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.04] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-blue-500/20 text-blue-300 ring-1 ring-inset ring-blue-500/30 mb-8">
              Get Started Today
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Ready to transform
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                your operations?
              </span>
            </h2>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Join leading enterprises that use ROQIT to cut costs, reduce emissions, and gain real-time intelligence across every asset in their fleet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/contact">
                <Button
                  size="lg"
                  className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-blue-500/50 hover:scale-105 group"
                  data-testid="cta-book-demo"
                >
                  <Calendar size={20} className="mr-2" />
                  Book a Demo
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-300"
                  data-testid="cta-contact-sales"
                >
                  Contact Sales
                </Button>
              </a>
            </div>

            <div className="mt-10 flex items-center gap-8">
              {[
                { value: "30%+", label: "Cost reduction" },
                { value: "Real-time", label: "Asset visibility" },
                { value: "14 days", label: "To go live" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: dashboard preview */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <div className="bg-slate-800/80 backdrop-blur-sm px-4 py-3 flex items-center gap-2 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
                <span className="ml-3 text-xs text-slate-400 font-mono">roqit.io/dashboard</span>
              </div>
              <img
                src={dashboardOverview}
                alt="ROQIT fleet management dashboard"
                className="w-full h-auto"
                data-testid="cta-dashboard-preview"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
