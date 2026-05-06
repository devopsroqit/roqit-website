import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import roqitLogoBlack from "@assets/ROQIT_black_blue_horizontal 4_1764653724097.png";
import roqitLogoWhite from "@assets/ROQIT_white_blue_horizontal_1764653736126.png";
import ThemeToggle from "./theme-toggle";
import { useTheme } from "@/contexts/theme-context";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme } = useTheme();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path: string) => location === path;

  return (
    <nav className={`${theme === 'dark' ? 'bg-slate-900/95' : 'bg-white/95'} backdrop-blur-md border-b ${theme === 'dark' ? 'border-slate-700/60' : 'border-slate-200/60'} sticky top-0 z-50 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-8">
          {/* Left: ROQIT + Tagline */}
          <div className="flex-shrink-0 px-4 py-3 rounded bg-[ffffff]">
            <Link
              href="/"
              data-testid="link-home"
              onClick={() => window.scrollTo(0, 0)}
            >
              <img
                src={theme === 'dark' ? roqitLogoWhite : roqitLogoBlack}
                alt="ROQIT"
                className="h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right: Navigation Links and Button */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            <Link href="/about" data-testid="link-about-us">
              <span className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} hover:text-primary transition-colors font-medium text-sm`}>
                About Us
              </span>
            </Link>
            <Link href="/solutions" data-testid="link-solutions">
              <span className={`${isActive('/solutions') ? 'text-primary' : theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} hover:text-primary transition-colors font-medium text-sm`}>
                Solutions
              </span>
            </Link>
            <Link href="/news" data-testid="link-news">
              <span className={`${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} hover:text-primary transition-colors font-medium text-sm`}>
                News
              </span>
            </Link>
            <Link href="/contact" data-testid="button-contact-us">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-2 font-medium text-sm">
                Contact us
              </Button>
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2 ml-auto">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className={`h-5 w-5 ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`} /> : <Menu className={`h-5 w-5 ${theme === 'dark' ? 'text-white' : 'text-slate-700'}`} />}
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className={`md:hidden ${theme === 'dark' ? 'bg-slate-800/95 border-slate-700' : 'bg-white/95 border-slate-200'} border-t`} data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/about" data-testid="mobile-link-about-us">
              <div className={`block px-3 py-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} hover:text-primary transition-colors font-medium`}>
                About Us
              </div>
            </Link>
            <Link href="/solutions" data-testid="mobile-link-solutions">
              <div className={`block px-3 py-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} hover:text-primary transition-colors font-medium`}>
                Solutions
              </div>
            </Link>
            <Link href="/news" data-testid="mobile-link-news">
              <div className={`block px-3 py-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'} hover:text-primary transition-colors font-medium`}>
                News
              </div>
            </Link>
            <Link href="/contact" data-testid="mobile-button-contact-us">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2 rounded-lg font-medium">
                Contact us
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
