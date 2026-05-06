import { useState } from "react";
import { X, Newspaper, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function NewsBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-primary to-accent text-white py-3 px-4 relative overflow-hidden" data-testid="banner-latest-news">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Newspaper className="w-5 h-5 flex-shrink-0" data-testid="icon-newspaper" />
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold" data-testid="text-banner-label">Latest News:</span>
            <span className="text-sm md:text-base" data-testid="text-banner-content">
              Aion-Tech Solutions launches ROQIT, zero emission asset management platform
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Link href="/news" data-testid="link-banner-read-more">
            <span className="flex items-center gap-1 text-sm font-medium hover:underline whitespace-nowrap bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all cursor-pointer">
              Read More
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close banner"
            data-testid="button-close-banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
