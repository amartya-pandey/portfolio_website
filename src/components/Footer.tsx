import { Heart, Github, Linkedin, Mail, ExternalLink, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com', color: 'hover:text-primary' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com', color: 'hover:text-primary' },
    { name: 'Kaggle', icon: ExternalLink, href: 'https://kaggle.com', color: 'hover:text-secondary' },
    { name: 'Email', icon: Mail, href: 'mailto:amartya@example.com', color: 'hover:text-secondary' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Left - Logo and tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary hover-glow-green transition-all duration-300 font-mono">
                AP_&lt;&gt;
              </span>
            </div>
            <p className="text-muted-foreground font-mono text-sm">
              Building the future with AI & Code
            </p>
          </div>

          {/* Center - Social Links */}
          <div className="flex justify-center">
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-accent/20 text-muted-foreground transition-all duration-300 hover:bg-accent/40 ${social.color} hover-glow-green`}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right - Back to top */}
          <div className="flex justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="border-primary/20 hover:border-primary text-primary hover:bg-primary/10 hover-glow-green font-mono"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider my-8"></div>

        {/* Bottom - Copyright and tech stack */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-2 text-secondary font-mono">
            <span>© {currentYear} Amartya Pandey. Built with</span>
            <Heart className="w-4 h-4 text-secondary animate-pulse" />
            <span>and lots of code.</span>
          </div>

          <div className="flex items-center gap-4 text-muted-foreground font-mono text-xs">
            <span>React</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Tailwind CSS</span>
            <span>•</span>
            <span className="text-primary">Lovable</span>
          </div>
        </div>

        {/* Hidden dev signature */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground/50 font-mono">
            &lt;!-- Crafted with precision and passion for AI/ML --&gt;
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;