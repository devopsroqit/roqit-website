import { Link, useLocation } from "wouter";
import { Linkedin } from "lucide-react";
import roqitLogo from "@assets/ROQIT_white_blue_horizontal_1764651999824.png";
import aionTechLogo from "@assets/Aiontech_white_logo_1764843950761.png";
import { useTheme } from "@/contexts/theme-context";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Footer() {
  const { ref, isVisible } = useScrollAnimation();
  const [location, setLocation] = useLocation();
  const { theme } = useTheme();

  const handleNavigation = (path: string) => {
    // If we're already on the target page, just scroll to top
    if (location === path) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      // Navigate to the new page, then scroll to top
      setLocation(path);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 100);
    }
  };

  return (
    <footer 
      ref={ref}
      className={`bg-dark text-white py-20 lg:py-24 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <div className="flex items-center gap-1 mb-0">
              <img 
                src={roqitLogo} 
                alt="ROQIT" 
                className="h-12 w-auto object-contain"
                data-testid="image-footer-logo"
              />
              <span className="text-gray-400 ml-[15px] mr-[15px]">|</span>
              <a href="https://aiontech.ai/" target="_blank" rel="noopener noreferrer" data-testid="link-footer-aiontech">
                <img 
                  src={aionTechLogo} 
                  alt="AION-TECH Solutions Limited" 
                  className="h-10 w-auto object-contain"
                />
              </a>
            </div>
            <p className="text-gray-300 mb-0 max-w-md" data-testid="text-footer-description">Backed by AION-TECH Solutions. Re-imagining how businesses manage and optimise assets to unlock operational efficiency and measurable ESG impact.</p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/roqit/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors" data-testid="link-linkedin">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div className="md:text-right">
            <h4 className="font-semibold mb-4" data-testid="text-footer-links-title">Quick Links</h4>
            <div className="flex flex-col gap-3 md:items-end">
              <a 
                href="/about" 
                onClick={(e) => { e.preventDefault(); handleNavigation('/about'); }} 
                className="text-gray-300 hover:text-primary transition-colors text-left md:text-right cursor-pointer" 
                data-testid="link-footer-about"
              >
                About Us
              </a>
              <a 
                href="/news" 
                onClick={(e) => { e.preventDefault(); handleNavigation('/news'); }} 
                className="text-gray-300 hover:text-primary transition-colors text-left md:text-right cursor-pointer" 
                data-testid="link-footer-news"
              >
                News
              </a>
              <a 
                href="/contact" 
                onClick={(e) => { e.preventDefault(); handleNavigation('/contact'); }} 
                className="text-gray-300 hover:text-primary transition-colors text-left md:text-right cursor-pointer" 
                data-testid="link-footer-contact"
              >
                Contact
              </a>
              <Link href="/privacy" data-testid="link-footer-privacy"><span className="text-gray-300 hover:text-primary transition-colors">Privacy Policy</span></Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300" data-testid="text-footer-copyright">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-6 text-sm">
            <p>&copy; 2025 AION-TECH Solutions Limited. All rights reserved.</p>
            <p>Built with sustainable technology principles.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
