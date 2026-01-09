import { profile } from '@/data/content';

const stackCategories = [
  { key: 'development', label: 'Desenvolvimento' },
  { key: 'backend', label: 'Backend & Dados' },
  { key: 'automation', label: 'Automação' },
  { key: 'design', label: 'Design & Vídeo' },
  { key: 'marketing', label: 'Marketing' },
] as const;

export function Stack() {
  return (
    <section className="section-padding bg-gradient-to-b from-transparent via-secondary/20 to-transparent">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stack & <span className="text-gradient">Ferramentas</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            As tecnologias e ferramentas que uso para transformar ideias em produtos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stackCategories.map(({ key, label }) => {
            const items = profile.stack[key as keyof typeof profile.stack];
            return (
              <div key={key} className="glass rounded-2xl p-6">
                <h3 className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
                  {label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-sm rounded-lg bg-secondary/50 text-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {item}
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
