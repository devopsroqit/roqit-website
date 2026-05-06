import { MapPin, Brain, Plug, Leaf } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  {
    icon: MapPin,
    color: "from-blue-500 to-cyan-500",
    bgLight: "bg-blue-50",
    bgDark: "dark:bg-blue-950/30",
    iconColor: "text-blue-600 dark:text-blue-400",
    title: "Track Everything",
    description:
      "Real-time visibility across your entire asset fleet — vehicles, equipment, and infrastructure — all in one unified dashboard. Know where everything is, always.",
    highlights: ["Live GPS tracking", "Asset health monitoring", "Geofence alerts"],
  },
  {
    icon: Brain,
    color: "from-purple-500 to-indigo-500",
    bgLight: "bg-purple-50",
    bgDark: "dark:bg-purple-950/30",
    iconColor: "text-purple-600 dark:text-purple-400",
    title: "AI-Powered Insights",
    description:
      "ROQIT's intelligence engine analyzes patterns across your operations, surfacing predictive maintenance alerts, route optimizations, and cost-saving opportunities automatically.",
    highlights: ["Predictive maintenance", "Anomaly detection", "Smart recommendations"],
  },
  {
    icon: Plug,
    color: "from-orange-500 to-amber-500",
    bgLight: "bg-orange-50",
    bgDark: "dark:bg-orange-950/30",
    iconColor: "text-orange-600 dark:text-orange-400",
    title: "Seamless Integrations",
    description:
      "Connect ROQIT with your existing ERP, telematics, fuel management, and IoT systems. Open APIs and pre-built connectors mean zero disruption to your current workflows.",
    highlights: ["Open REST APIs", "ERP connectors", "IoT device support"],
  },
  {
    icon: Leaf,
    color: "from-green-500 to-emerald-500",
    bgLight: "bg-green-50",
    bgDark: "dark:bg-green-950/30",
    iconColor: "text-green-600 dark:text-green-400",
    title: "Built for Sustainability",
    description:
      "Automated carbon accounting, emissions tracking, and ESG reporting built into the core platform. Turn sustainability from a compliance burden into a competitive advantage.",
    highlights: ["Carbon credit tracking", "ESG dashboards", "Regulatory reports"],
  },
];

export default function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`py-24 bg-white dark:bg-slate-900 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-primary/10 text-primary ring-1 ring-inset ring-primary/20 mb-6">
            Platform Capabilities
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
            Everything you need,{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              nothing you don't
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            ROQIT is a modular platform — deploy the capabilities your business needs today and expand as you grow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 ${feature.bgLight} ${feature.bgDark}`}
                data-testid={`feature-card-${index}`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={26} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.highlights.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${feature.color}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
