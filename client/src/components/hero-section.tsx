import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import VideoModal from "./video-modal";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight, Play, Truck, Train, Ship, Factory, Plane, MapPin, Leaf, BarChart3 } from "lucide-react";

export default function HeroSection() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref}
      className={`relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 py-24 lg:py-32 overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Data flow lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,100 Q200,50 400,100 T800,100" stroke="url(#lineGradient)" strokeWidth="2" fill="none" className="animate-pulse" />
          <path d="M0,200 Q300,150 600,200 T1200,200" stroke="url(#lineGradient)" strokeWidth="2" fill="none" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          <path d="M0,300 Q400,250 800,300 T1600,300" stroke="url(#lineGradient)" strokeWidth="2" fill="none" className="animate-pulse" style={{ animationDelay: '1s' }} />
        </svg>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-white/90 font-medium">Next-Gen Asset Intelligence Platform</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6 tracking-tight" data-testid="text-hero-title">
              A Modular Platform for{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Real-Time Asset, Operations & ESG Intelligence</span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-xl" data-testid="text-hero-description">Built to track, analyse, and optimise assets across industries from fleets to railways to maritime using IoT, telematics, and AI-driven insights.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/contact" data-testid="button-request-demo">
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105 text-lg group">
                  Request Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button 
                variant="outline" 
                onClick={() => setIsVideoModalOpen(true)}
                className="border-2 border-white/30 text-white px-8 py-6 rounded-xl font-semibold hover:bg-white/10 hover:border-white/50 transition-all duration-300 text-lg group bg-transparent"
                data-testid="button-explore-platform"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Explore Platform
              </Button>
            </div>
            
            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">IoT</div>
                <div className="text-sm text-slate-400">Connected</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">AI</div>
                <div className="text-sm text-slate-400">Powered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">ESG</div>
                <div className="text-sm text-slate-400">Ready</div>
              </div>
            </div>
          </div>
          
          <div className="relative lg:ml-8">
            {/* Connected Assets Visualization */}
            <div className="relative w-full max-w-lg mx-auto" data-testid="hero-visualization">
              {/* Central glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 rounded-full blur-3xl scale-110"></div>
              
              {/* Hexagonal grid background */}
              <div className="relative w-80 h-80 mx-auto">
                {/* Animated connection lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 320">
                  <defs>
                    <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                  {/* Connection lines from center to nodes */}
                  <line x1="160" y1="160" x2="160" y2="40" stroke="url(#connectionGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" />
                  <line x1="160" y1="160" x2="280" y2="100" stroke="url(#connectionGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <line x1="160" y1="160" x2="280" y2="220" stroke="url(#connectionGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
                  <line x1="160" y1="160" x2="160" y2="280" stroke="url(#connectionGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '0.9s' }} />
                  <line x1="160" y1="160" x2="40" y2="220" stroke="url(#connectionGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '1.2s' }} />
                  <line x1="160" y1="160" x2="40" y2="100" stroke="url(#connectionGradient)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
                </svg>
                
                {/* Center hub - ROQIT Platform */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
                    <div className="relative w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex flex-col items-center justify-center shadow-xl shadow-cyan-500/30 border border-white/20">
                      <MapPin className="w-8 h-8 text-white mb-1" />
                      <span className="text-white font-bold text-sm">ROQIT</span>
                    </div>
                  </div>
                </div>
                
                {/* Industry nodes */}
                {/* Fleet - Top */}
                <div className="absolute left-1/2 top-0 -translate-x-1/2 animate-float">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 border border-white/20 hover:scale-110 transition-transform">
                    <Truck className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs text-white/80 font-medium">Fleet</span>
                  </div>
                </div>
                
                {/* Railways - Top Right */}
                <div className="absolute right-0 top-[15%] animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 border border-white/20 hover:scale-110 transition-transform">
                    <Train className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs text-white/80 font-medium">Railways</span>
                  </div>
                </div>
                
                {/* Maritime - Bottom Right */}
                <div className="absolute right-0 bottom-[15%] animate-float" style={{ animationDelay: '1s' }}>
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30 border border-white/20 hover:scale-110 transition-transform">
                    <Ship className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs text-white/80 font-medium">Maritime</span>
                  </div>
                </div>
                
                {/* ESG - Bottom */}
                <div className="absolute left-1/2 bottom-0 -translate-x-1/2 animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 border border-white/20 hover:scale-110 transition-transform">
                    <Leaf className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs text-white/80 font-medium">ESG</span>
                  </div>
                </div>
                
                {/* Manufacturing - Bottom Left */}
                <div className="absolute left-0 bottom-[15%] animate-float" style={{ animationDelay: '2s' }}>
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30 border border-white/20 hover:scale-110 transition-transform">
                    <Factory className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs text-white/80 font-medium">Industry</span>
                  </div>
                </div>
                
                {/* Aviation - Top Left */}
                <div className="absolute left-0 top-[15%] animate-float" style={{ animationDelay: '2.5s' }}>
                  <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/30 border border-white/20 hover:scale-110 transition-transform">
                    <Plane className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-xs text-white/80 font-medium">Aviation</span>
                  </div>
                </div>
              </div>
              
              {/* Floating metric cards */}
              <div className="absolute -top-2 -right-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-3 shadow-xl animate-float" style={{ animationDelay: '0.7s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-white/80">Live</span>
                </div>
                <div className="text-lg font-bold text-white">2.4M+</div>
                <div className="text-[10px] text-cyan-400">Data points/day</div>
              </div>
              
              <div className="absolute -bottom-2 -left-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-3 shadow-xl animate-float" style={{ animationDelay: '1.2s' }}>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-3 h-3 text-green-400" />
                  <span className="text-xs text-white/80">Analytics</span>
                </div>
                <div className="text-lg font-bold text-white">99.9%</div>
                <div className="text-[10px] text-purple-400">Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Video Modal */}
      <VideoModal 
        isOpen={isVideoModalOpen} 
        onClose={() => setIsVideoModalOpen(false)} 
      />
    </section>
  );
}
