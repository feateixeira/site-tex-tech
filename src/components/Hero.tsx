import { Github, Linkedin, Instagram, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/content';

const floatingProjects = [
  { name: 'Burguer.IA', delay: '0s' },
  { name: 'Na Brasa', delay: '0.5s' },
  { name: 'Automação', delay: '1s' },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-animated opacity-30" />
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'var(--gradient-hero)' }}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      {/* Floating Project Cards */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {floatingProjects.map((project, i) => (
          <div
            key={project.name}
            className="absolute glass rounded-lg px-4 py-2 text-sm font-medium animate-float"
            style={{
              top: `${20 + i * 25}%`,
              right: `${10 + i * 5}%`,
              animationDelay: project.delay,
            }}
          >
            <span className="text-primary mr-2">●</span>
            {project.name}
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container-narrow relative z-10 text-center pt-20">
        <div className="animate-fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-muted-foreground mb-6">
            {profile.location}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up delay-100">
          <span className="text-gradient">{profile.tagline.split('—')[0]}</span>
          <br />
          <span className="text-foreground">{profile.tagline.split('—')[1]}</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
          {profile.role}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-up delay-300">
          <Button variant="hero" size="lg" asChild>
            <a href="#services">Ver serviços e preços</a>
          </Button>
          <Button variant="hero-outline" size="lg" asChild>
            <a href="#contact">Solicitar orçamento</a>
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 animate-fade-up delay-400">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={profile.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-up delay-500">
          <a
            href="#services"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="text-sm">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
