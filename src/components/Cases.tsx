import { CheckCircle2, ArrowRight } from 'lucide-react';
import { profile } from '@/data/content';
import { cn } from '@/lib/utils';

const statusLabels: Record<string, { label: string; className: string }> = {
  real: { label: 'Projeto Real', className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
  development: { label: 'Em Desenvolvimento', className: 'bg-primary/10 text-primary border-primary/30' },
  concept: { label: 'Conceito', className: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
};

export function Cases() {
  return (
    <section id="cases" className="section-padding relative bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Casos <span className="text-gradient">reais</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Projetos onde marketing, conteúdo e tecnologia se uniram para criar resultados tangíveis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {profile.cases.map((caseItem, index) => {
            const status = statusLabels[caseItem.status];
            return (
              <div
                key={caseItem.id}
                className="group glass rounded-2xl p-8 card-hover flex flex-col"
              >
                <div className="flex items-start justify-between mb-6">
                  <span
                    className={cn(
                      'text-xs font-medium px-3 py-1 rounded-full border',
                      status.className
                    )}
                  >
                    {status.label}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {caseItem.title}
                </h3>

                <div className="space-y-4 mb-6 flex-grow">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">Desafio</span>
                    <p className="text-sm text-foreground mt-1">{caseItem.challenge}</p>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">Solução</span>
                    <p className="text-sm text-foreground mt-1">{caseItem.solution}</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground mb-3 block">
                    Destaques
                  </span>
                  <ul className="space-y-2">
                    {caseItem.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
