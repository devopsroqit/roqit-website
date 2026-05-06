import { MapPin, Truck, Leaf, Shield, BarChart3, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function PlatformModulesSection() {
  const modules = [
    {
      icon: MapPin,
      title: "Asset Tracking",
      description: "Track assets in real time with precise telematics, behavioural data, and operational metrics.",
      features: ["Real-time GPS", "Telemetry", "Driver behaviour", "Utilisation reports"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      icon: Truck,
      title: "Operations Management",
      description: "Digitise trips, driver workflows, tasks, and incidents with end-to-end visibility.",
      features: ["Trip planning", "Route optimisation", "Duty logs", "Compliance"],
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      icon: Leaf,
      title: "ESG & Carbon Intelligence",
      description: "Measure, monitor, and reduce emissions with accurate data and automated reporting.",
      features: ["Emissions calculation", "Carbon footprint", "ESG scoring", "Carbon credits"],
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-50 dark:bg-green-900/20"
    },
    {
      icon: Shield,
      title: "Insurance & Risk",
      description: "Predictive scoring, incident insights, and risk models enabling pay-per-use insurance.",
      features: ["Predictive models", "Incident detection", "Risk scoring", "Premium mapping"],
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20"
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Dashboards, trends, anomalies, and predictive analytics for smarter decision-making.",
      features: ["Custom dashboards", "AI recommendations", "Anomaly detection", "KPI tracking"],
      color: "from-indigo-500 to-blue-500",
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20"
    }
  ];

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className={`py-24 lg:py-32 bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full px-4 py-2 mb-6">
            <span className="text-sm text-blue-700 dark:text-blue-300 font-medium">Platform Modules</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight" data-testid="text-modules-title">
            One Platform.{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">Every Asset.</span>{" "}
            Any Industry.
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Activate only what you need. Scale as you grow. Our modular architecture adapts to your unique business requirements.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => {
            const IconComponent = module.icon;
            return (
              <div
                key={index}
                className={`group relative bg-white dark:bg-slate-800/50 backdrop-blur-xl border border-slate-200 dark:border-slate-700 rounded-3xl p-8 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${index === 4 ? 'lg:col-start-2' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-module-${index}`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${module.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {module.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {module.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {module.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="text-xs bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-white/80 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link href="/contact" data-testid="button-explore-modules">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 text-lg group">
              Know more
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
