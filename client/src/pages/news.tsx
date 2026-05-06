import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";

// Import publication logos
import economicTimesLogo from "@assets/idak_25_JF_1762853656830_1762853769719.jpeg";
import timesOfIndiaLogo from "@assets/idLSjad9UR_1762853669202_1762853769718.png";
import etAutoLogo from "@assets/idjkmpSLY1_1762853679880_1762853769720.jpeg";
import autocarProLogo from "@assets/idJbiVWWG5_1762853693163_1762853769720.jpeg";
import investmentGuruLogo from "@assets/logo (1)_1762853769719.png";
import motoringTrendsLogo from "@assets/id3JX2sidK_logos_1762853769719.jpeg";

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  url: string;
  publication: string;
  logo: string;
  image?: string;
}

const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "Aion-Tech Solutions launches ROQIT, zero emission asset management platform",
    excerpt: "Aion-Tech Solutions has launched a new AI-powered platform for managing zero-emission fleets. The solution supports various vehicle types and aims to boost India's net-zero goals. The platform offers live tracking, predictive maintenance, and route optimisation.",
    date: "2025-10-09",
    category: "Press Release",
    publication: "Economic Times",
    logo: economicTimesLogo,
    url: "https://m.economictimes.com/small-biz/sustainability/aion-tech-solutions-launches-roqit-zero-emission-asset-management-platform/amp_articleshow/124406092.cms"
  },
  {
    id: 2,
    title: "Hyderabad: Aion-Tech Solutions launches India's first AI-based electric vehicle management platform",
    excerpt: "Hyderabad-based Aion-Tech Solutions has launched ROQIT, India's first AI-powered digital platform for managing electric and zero-emission vehicle fleets. This innovative solution tracks and optimizes performance across various vehicle types.",
    date: "2025-10-10",
    category: "Media Coverage",
    publication: "Times of India",
    logo: timesOfIndiaLogo,
    url: "https://timesofindia.indiatimes.com/city/hyderabad/hyderabad-aion-tech-solutions-launches-indias-first-ai-based-electric-vehicle-management-platform/amp_articleshow/124442774.cms"
  },
  {
    id: 3,
    title: "Aion-Tech Solutions launches ROQIT platform for zero emission fleet management",
    excerpt: "The platform is designed to support intelligent fleet operations across four-wheelers, buses, trucks, and railway assets. ROQIT offers features such as live asset tracking, predictive maintenance, and AI-assisted route optimisation.",
    date: "2025-10-09",
    category: "Industry News",
    publication: "ET Auto",
    logo: etAutoLogo,
    url: "https://auto.economictimes.indiatimes.com/news/aftermarket/aion-tech-solutions-launches-roqit-platform-for-zero-emission-fleet-management/124422011"
  },
  {
    id: 4,
    title: "Aion-Tech Solutions Launches ROQIT Platform for Zero-Emission Fleet Management",
    excerpt: "The company launches ROQIT, India's first OEM-agnostic AI platform for zero-emission fleet management, offering real-time tracking, predictive maintenance, and emissions analytics.",
    date: "2025-10-09",
    category: "Industry News",
    publication: "Autocar Pro",
    logo: autocarProLogo,
    url: "https://www.autocarpro.in/news/aion-tech-solutions-launches-roqit-platform-for-zero-emission-fleet-management-129144?amp=1"
  },
  {
    id: 5,
    title: "Aion-Tech Solutions Launches ROQIT - Driving the Future of Sustainable Mobility",
    excerpt: "As India accelerates toward net-zero targets and rapid EV adoption, ROQIT provides the long-missing digital backbone for managing zero-emission fleets across four-wheelers, buses, trucks, and railway assets.",
    date: "2025-10-09",
    category: "Press Release",
    publication: "Investment Guru India",
    logo: investmentGuruLogo,
    url: "https://investmentguruindia.com/newsdetail/aion-tech-solutions-launches-roqit-zero-emission-asset-management-platform-driving-the-future-of-sustainable-mobility-817952"
  },
  {
    id: 6,
    title: "Aion-Tech Subsidiary Launches AI Platform For Zero-Emission Fleets",
    excerpt: "The platform, which is cloud native, provides the digital framework for managing zero-emission assets, including four-wheelers, buses, trucks and railway stock, as India works toward net-zero targets.",
    date: "2025-10-09",
    category: "Media Coverage",
    publication: "Motoring Trends",
    logo: motoringTrendsLogo,
    url: "https://motoring-trends.com/alternative-energy/aion-tech-subsidiary-launches-ai-platform-for-zero-emission-fleets"
  }
];

export default function News() {
  // Sort articles by date (latest first)
  const sortedArticles = [...newsArticles].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Press Release": "bg-primary/10 text-primary",
      "Industry News": "bg-accent/10 text-accent",
      "Media Coverage": "bg-secondary/10 text-secondary",
      "Case Study": "bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
      "Company Update": "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400"
    };
    return colors[category] || "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400";
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Navigation />
      
      <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6" data-testid="text-news-title">
              Latest News & Updates
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto" data-testid="text-news-description">
              Stay informed with the latest developments in fleet management, product updates, and industry insights from ROQIT.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedArticles.map((article, index) => (
              <a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                data-testid={`card-news-${index + 1}`}
              >
                <Card className="group hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border-slate-200 dark:border-slate-700 h-full overflow-hidden">
                  <CardContent className="p-6 relative">
                    {/* Publication Logo - Prominent at top */}
                    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-200 dark:border-slate-700">
                      <img 
                        src={article.logo} 
                        alt={`${article.publication} logo`}
                        className="h-8 w-auto object-contain"
                        data-testid={`img-publication-logo-${index + 1}`}
                      />
                      <span 
                        className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                        data-testid={`text-publication-${index + 1}`}
                      >
                        {article.publication}
                      </span>
                    </div>

                    {/* Category and Date */}
                    <div className="flex items-center justify-between mb-4">
                      <span 
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.category)}`}
                        data-testid={`badge-category-${index + 1}`}
                      >
                        {article.category}
                      </span>
                      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400" data-testid={`text-date-${index + 1}`}>
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(article.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                    </div>
                    
                    {/* Article Title */}
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 group-hover:text-primary dark:group-hover:text-primary transition-colors line-clamp-2" data-testid={`text-title-${index + 1}`}>
                      {article.title}
                    </h3>
                    
                    {/* Preview text - expands on hover */}
                    <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3 group-hover:line-clamp-none transition-all" data-testid={`text-excerpt-${index + 1}`}>
                      {article.excerpt}
                    </p>
                    
                    {/* Read more link */}
                    <div className="flex items-center text-primary dark:text-primary group-hover:translate-x-2 transition-transform mt-auto" data-testid={`link-read-more-${index + 1}`}>
                      <span className="text-sm font-medium mr-2">Read full article on {article.publication}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>

                    {/* Hover overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4" data-testid="text-newsletter-title">
            Stay Updated
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto" data-testid="text-newsletter-description">
            Subscribe to our newsletter to receive the latest news, product updates, and industry insights directly in your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="input-newsletter-email"
            />
            <button 
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              data-testid="button-newsletter-subscribe"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
