import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Truck, Train, HardHat, Zap, Factory, ArrowRight, CheckCircle2,
  Radio, Eye, BarChart3, Boxes, MapPin, Wrench, Gauge, Leaf
} from "lucide-react";

function SectionHeader({ badge, title, highlight, description }: {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
}) {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-primary/10 text-primary ring-1 ring-inset ring-primary/20 mb-6">
        {badge}
      </div>
      <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
        {title}{" "}
        {highlight && (
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
        {description}
      </p>
    </div>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-green-500/10 text-green-600 dark:text-green-400 ring-1 ring-green-500/30 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
      Live Deployment
    </span>
  );
}

function ComingSoonBadge({ label = "Expanding" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/30 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide">
      {label}
    </span>
  );
}

function DiscussionBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-slate-500/10 text-slate-600 dark:text-slate-400 ring-1 ring-slate-500/30 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide">
      In Discussion
    </span>
  );
}

function PocBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/30 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
      POC
    </span>
  );
}

export default function Solutions() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const { ref: fleetRef, isVisible: fleetVisible } = useScrollAnimation();
  const { ref: railRef, isVisible: railVisible } = useScrollAnimation();
  const { ref: moreRef, isVisible: moreVisible } = useScrollAnimation();
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navigation />

      {/* ── Hero ─────────────────────────────────────── */}
      <div
        ref={heroRef}
        className={`py-24 lg:py-32 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 transition-all duration-1000 ${
          heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-primary/10 text-primary ring-1 ring-inset ring-primary/20 mb-8">
            Real-world deployments
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight leading-tight" data-testid="text-solutions-title">
            Where ROQIT is{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              running today
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed" data-testid="text-solutions-description">
            ROQIT is live across fleet operations and railway logistics — and actively expanding into new sectors. Every deployment is built on real operational data, not demos.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 bg-green-500/10 text-green-700 dark:text-green-400 rounded-full px-4 py-2 text-sm font-medium ring-1 ring-green-500/20">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              2 live deployments
            </div>
            <div className="flex items-center gap-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full px-4 py-2 text-sm font-medium ring-1 ring-amber-500/20">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              1 in POC
            </div>
            <div className="flex items-center gap-2 bg-blue-500/10 text-blue-700 dark:text-blue-400 rounded-full px-4 py-2 text-sm font-medium ring-1 ring-blue-500/20">
              Multiple sectors in pipeline
            </div>
          </div>
        </div>
      </div>

      {/* ── Fleet Operations ─────────────────────────── */}
      <section
        ref={fleetRef}
        className={`py-24 lg:py-32 bg-white dark:bg-slate-900 transition-all duration-1000 ${
          fleetVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: content */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <LiveBadge />
                <span className="text-slate-400 text-sm">Use Case</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <Truck className="text-white" size={24} />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white" data-testid="text-fleet-title">
                  Fleet Operations
                </h2>
              </div>
              <p className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-6">
                Live with a mobility fleet operator in India
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8">
                ROQIT is deployed with a mobility-as-a-service fleet operator managing multi-OEM vehicles across urban routes. The platform unified telematics, dashcam feeds, fuel sensors, and driver data into a single operations view — for the first time.
              </p>
              <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 mb-8 border border-slate-200 dark:border-slate-700">
                <p className="text-slate-800 dark:text-slate-200 font-semibold text-lg italic">
                  "Everything → one platform. Everything → actually understandable."
                </p>
              </div>
              <div className="space-y-4">
                {[
                  { icon: Radio, label: "Unified multi-OEM data", desc: "GPS, telematics, and sensor streams from Tata, Ashok Leyland, BharatBenz — all in one real-time layer. No switching dashboards. No data silos." },
                  { icon: Eye, label: "Dashcam & Vision Analytics", desc: "Live dashcam analytics and driver safety monitoring in real ROQIT deployment." },
                  { icon: Gauge, label: "Fuel & driver intelligence", desc: "Fuel sensor integration, driver behaviour scoring, and duty log automation." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white mb-1">{item.label}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: capability cards */}
            <div className="space-y-4" data-testid="fleet-capabilities">
              {[
                { icon: MapPin, title: "Real-time GPS & Telematics", color: "from-blue-500 to-cyan-500", items: ["Live vehicle positions", "Speed & acceleration data", "Geofence alerts", "Route deviation detection"] },
                { icon: Eye, title: "Dashcam & Safety", color: "from-purple-500 to-indigo-500", items: ["Forward collision warning", "Driver drowsiness detection", "Harsh braking events", "Incident clip capture"] },
                { icon: BarChart3, title: "Operations Intelligence", color: "from-green-500 to-emerald-500", items: ["Trip planning & dispatch", "Driver performance scores", "Fuel efficiency reports", "Compliance dashboards"] },
              ].map((card, i) => (
                <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-300" data-testid={`fleet-card-${i}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                      <card.icon size={18} className="text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{card.title}</h3>
                  </div>
                  <ul className="grid grid-cols-2 gap-2">
                    {card.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle2 size={14} className="text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Rail Logistics / RailParcel ──────────────── */}
      <section
        ref={railRef}
        className={`py-24 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 transition-all duration-1000 ${
          railVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: three-leg flow diagram */}
            <div className="order-2 lg:order-1" data-testid="rail-flow">
              {/* Data inputs */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">Data Inputs</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: "🛤️", label: "Railway Network" },
                    { icon: "🏢", label: "Station Operations" },
                    { icon: "🤝", label: "Logistics Partners" },
                    { icon: "📦", label: "Parcel Lifecycle Events" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-slate-700 flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="text-lg">{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* ROQIT layer */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-6 text-center shadow-xl shadow-blue-500/20">
                <div className="text-lg font-bold mb-3">ROQIT Intelligence Layer</div>
                <div className="grid grid-cols-2 gap-2 text-sm text-blue-100">
                  {["Data unification & mapping", "Workflow orchestration", "Real-time state engine", "Communication sync"].map((item, i) => (
                    <div key={i} className="bg-white/10 rounded-lg px-3 py-2">{item}</div>
                  ))}
                </div>
              </div>

              {/* Outputs */}
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">RailParcel Output</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: "📱", label: "Customer App Experience" },
                    { icon: "📊", label: "Ops Dashboard & Control" },
                    { icon: "🚗", label: "Driver & Station Workflows" },
                    { icon: "📈", label: "Analytics & Reporting" },
                  ].map((item, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-slate-700 flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="text-lg">{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: content */}
            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-6">
                <LiveBadge />
                <span className="text-slate-400 text-sm">Use Case</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <Train className="text-white" size={24} />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white" data-testid="text-rail-title">
                  Rail Logistics
                </h2>
              </div>
              <p className="text-lg text-indigo-600 dark:text-indigo-400 font-medium mb-6">
                Live with Indian Railways' RailParcel network — since February 2026
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8">
                ROQIT is the digital intelligence layer powering parcel tracking, station operations, and delivery coordination for the RailParcel programme under Indian Railways.
              </p>
              <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 mb-8 border border-slate-200 dark:border-slate-700">
                <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  Rail logistics runs through three separate legs — first-mile pickup, rail transit, and last-mile delivery — and no single system has ever owned all three. Operations teams chased parcels over phone calls. Customers got silence. Handoffs failed silently.
                </p>
                <p className="text-blue-600 dark:text-blue-400 font-bold mt-4">
                  Three legs. One platform. Zero blind spots.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-8" data-testid="rail-legs">
                {[
                  { step: "01", label: "First-Mile Pickup", color: "border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20" },
                  { step: "02", label: "Rail Transit", color: "border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20" },
                  { step: "03", label: "Last-Mile Delivery", color: "border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20" },
                ].map((item, i) => (
                  <div key={i} className={`rounded-xl p-4 border text-center ${item.color}`}>
                    <div className="text-2xl font-bold text-slate-400 dark:text-slate-500 mb-1">{item.step}</div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-tight">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4" data-testid="rail-stats">
                {[
                  { value: "1,200+", label: "Assets Tracked", sub: "Across logistics network" },
                  { value: "12,000+", label: "Consignments", sub: "Handled since launch" },
                  { value: "5,000+", label: "App Downloads", sub: "Play Store & App Store" },
                ].map((stat, i) => (
                  <div key={i} className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-4 border border-indigo-100 dark:border-indigo-800 text-center">
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">{stat.value}</div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-0.5">{stat.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── More Sectors ─────────────────────────────── */}
      <section
        ref={moreRef}
        className={`py-24 lg:py-32 bg-white dark:bg-slate-900 transition-all duration-1000 ${
          moreVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Expanding"
            title="More sectors ROQIT is"
            highlight="extending into"
            description="The same modular platform adapts to any asset-intensive industry. These sectors are next."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Mining */}
            <div className="group bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-amber-200 dark:hover:border-amber-700 transition-all duration-300 hover:-translate-y-1" data-testid="sector-card-mining">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <HardHat className="text-white" size={26} />
                </div>
                <PocBadge />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Mining
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Proving ROQIT's capability in high-stakes mining environments — tracking heavy machinery, monitoring equipment health, and delivering real-time operational visibility across remote mine sites.
              </p>
              <ul className="space-y-2">
                {["Heavy machinery tracking", "Equipment health monitoring", "Remote site visibility", "Downtime prevention"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Construction & Infrastructure */}
            <div className="group bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-orange-200 dark:hover:border-orange-700 transition-all duration-300 hover:-translate-y-1" data-testid="sector-card-construction">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <HardHat className="text-white" size={26} />
                </div>
                <ComingSoonBadge />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Construction & Infrastructure
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Excavators, cranes, and heavy equipment spread across dozens of project sites. ROQIT tracks utilisation, vibration anomalies, and predictive maintenance signals — so breakdowns are caught before they shut down a project.
              </p>
              <ul className="space-y-2">
                {["Equipment tracking", "Vibration monitoring", "Predictive maintenance", "Site utilisation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Energy & Utilities */}
            <div className="group bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-green-200 dark:hover:border-green-700 transition-all duration-300 hover:-translate-y-1" data-testid="sector-card-energy">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Zap className="text-white" size={26} />
                </div>
                <ComingSoonBadge />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Energy & Utilities
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Power infrastructure demands near-zero downtime. ROQIT monitors generator health, load patterns, and fuel consumption — surfacing anomalies before they become outages.
              </p>
              <ul className="space-y-2">
                {["Generator monitoring", "Load analysis", "Anomaly detection", "Fuel efficiency"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Heavy Industry */}
            <div className="group bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-500 transition-all duration-300 hover:-translate-y-1" data-testid="sector-card-heavy-industry">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Factory className="text-white" size={26} />
                </div>
                <DiscussionBadge />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Heavy Industry
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                ROQIT's platform is being evaluated for deployment in large-scale industrial asset environments — where equipment uptime, remote monitoring, and operational visibility are critical.
              </p>
              <ul className="space-y-2">
                {["Remote asset monitoring", "Equipment uptime tracking", "Operational visibility", "Scalable deployment"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 italic">
                If this matches your context, talk to us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section
        ref={ctaRef}
        className={`py-24 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 transition-all duration-1000 ${
          ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium bg-blue-500/20 text-blue-300 ring-1 ring-inset ring-blue-500/30 mb-8">
            Your Use Case
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight" data-testid="text-solutions-cta">
            Have a specific operational challenge?
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Tell us your use case. Our team will show you how ROQIT would work in your environment — in one call.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-blue-500 hover:bg-blue-400 text-white px-10 py-4 text-lg font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300 group"
                data-testid="solutions-cta-button"
              >
                Talk to an Engineer
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white hover:border-white/50 px-10 py-4 text-lg font-semibold rounded-xl backdrop-blur-sm transition-all duration-300 [&:hover]:text-white [&:hover]:bg-white/10"
              >
                About ROQIT
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
