import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { profile } from '@/data/content';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const filters = [
  { id: 'all', label: 'Todos' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'video', label: 'Vídeo' },
  { id: 'programming', label: 'Programação' },
  { id: 'saas', label: 'SaaS' },
  { id: 'automation', label: 'Automação' },
];

const statusLabels: Record<string, { label: string; className: string }> = {
  real: { label: 'Real', className: 'bg-emerald-500/10 text-emerald-400' },
  development: { label: 'Em dev', className: 'bg-primary/10 text-primary' },
  concept: { label: 'Conceito', className: 'bg-amber-500/10 text-amber-400' },
};

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = profile.projects.filter((project) =>
    activeFilter === 'all' ? true : project.categories.includes(activeFilter)
  );

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Meus <span className="text-gradient">projetos</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Do conceito à execução, cada projeto é pensado para gerar impacto real.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
                activeFilter === filter.id
                  ? 'bg-primary text-primary-foreground glow-sm'
                  : 'glass hover:bg-secondary'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const status = statusLabels[project.status];
            return (
              <div
                key={project.id}
                className="group glass rounded-2xl p-6 card-hover flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className={cn('text-xs px-2 py-1 rounded-full', status.className)}>
                    {status.label}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-mono">→</span>
                    <span className="text-muted-foreground">{project.problem}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-mono">→</span>
                    <span className="text-muted-foreground">{project.solution}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary font-mono">→</span>
                    <span className="text-foreground font-medium">{project.impact}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-border">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
