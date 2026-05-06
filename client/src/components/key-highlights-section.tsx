import { MapPin, Leaf, Puzzle, Plug, Brain } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function KeyHighlightsSection() {
  const highlights = [
    {
      icon: MapPin,
      text: "Real-time location, health, and operational insights",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Leaf,
      text: "ESG & carbon intelligence",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Puzzle,
      text: "Modular design — activate only what you need",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Plug,
      text: "Works with any IoT device or OEM API",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Brain,
      text: "AI-driven analytics and alerts",
      color: "from-indigo-500 to-blue-500"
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
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight" data-testid="text-highlights-title">
            One Platform.{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">Every Asset.</span>{" "}
            Any Industry.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {highlights.map((highlight, index) => {
            const IconComponent = highlight.icon;
            return (
              <div
                key={index}
                className={`group relative bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-highlight-${index}`}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${highlight.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <IconComponent className="w-7 h-7 text-white" />
                </div>
                <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  {highlight.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
