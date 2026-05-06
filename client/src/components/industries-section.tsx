import { Truck, Train, Ship, HardHat, Package, Factory, Plane, Building2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function IndustriesSection() {
  const industries = [
    {
      icon: Truck,
      name: "Fleet Management",
      description: "Commercial vehicles, logistics, and transportation"
    },
    {
      icon: Train,
      name: "Railways",
      description: "Rail networks and rolling stock monitoring"
    },
    {
      icon: Ship,
      name: "Maritime",
      description: "Shipping, ports, and vessel tracking"
    },
    {
      icon: HardHat,
      name: "Mining",
      description: "Heavy equipment and extraction operations"
    },
    {
      icon: Package,
      name: "Logistics",
      description: "Warehousing and supply chain management"
    },
    {
      icon: Factory,
      name: "Manufacturing",
      description: "Production assets and facility management"
    },
    {
      icon: Plane,
      name: "Aviation",
      description: "Ground support and aircraft operations"
    },
    {
      icon: Building2,
      name: "Enterprise",
      description: "Any asset-intensive business"
    }
  ];

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className={`py-24 lg:py-32 bg-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 dark:bg-gradient-to-br relative overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 dark:bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full px-4 py-2 mb-6">
            <span className="text-sm text-blue-700 dark:text-blue-300 font-medium">Industries We Serve</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight" data-testid="text-industries-title">
            ROQIT adapts to{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">any industry</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            From fleets to railways, maritime operations to mining, logistics to any asset-intensive business.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <div
                key={index}
                className={`group relative bg-white dark:bg-slate-800/50 backdrop-blur-xl border border-slate-200 dark:border-slate-700 rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 75}ms` }}
                data-testid={`card-industry-${index}`}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-blue-500/20">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                  {industry.name}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
