import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/content';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#services', label: 'Serviços' },
  { href: '#cases', label: 'Cases' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#about', label: 'Sobre' },
  { href: '#contact', label: 'Contato' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'glass-strong py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container-wide flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight hover:text-primary transition-colors">
          {profile.shortName.split(' ')[0]}
          <span className="text-primary">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button variant="outline" size="sm" asChild>
            <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">
              Falar comigo
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong border-t border-border mt-3">
          <nav className="container-wide py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button variant="default" className="mt-4" asChild>
              <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">
                Falar comigo
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
