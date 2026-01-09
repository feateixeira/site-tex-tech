import { Megaphone, Video, Code, Bot, Briefcase, LucideIcon, Check, Clock } from 'lucide-react';
import { profile } from '@/data/content';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, LucideIcon> = {
  megaphone: Megaphone,
  video: Video,
  code: Code,
  bot: Bot,
  briefcase: Briefcase,
};

export function Services() {
  const videoServices = profile.services.filter((s) => s.id?.startsWith('video-'));
  const otherServices = profile.services.filter((s) => !s.id?.startsWith('video-'));

  return (
    <section id="services" className="section-padding relative">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Serviços de <span className="text-gradient">Edição de Vídeo</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Transformo seu material em vídeos profissionais que engajam e convertem. Preços transparentes e entrega rápida.
          </p>
        </div>

        {/* Serviços de Vídeo com Preços */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {videoServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Video;
            return (
              <div
                key={service.id}
                className="group glass rounded-2xl p-6 card-hover border-2 border-primary/20 hover:border-primary/40 transition-all"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon size={24} className="text-primary" />
                  </div>
                  {service.duration && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock size={14} />
                      <span>{service.duration}</span>
                    </div>
                  )}
                </div>
                
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

                {service.idealFor && (
                  <div className="mb-4">
                    <p className="text-xs font-medium text-primary mb-2">Ideal para:</p>
                    <p className="text-xs text-muted-foreground">{service.idealFor}</p>
                  </div>
                )}

                {service.includes && (
                  <div className="mb-4">
                    <p className="text-xs font-medium mb-2">Inclui:</p>
                    <ul className="space-y-1.5">
                      {service.includes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <Check size={14} className="text-primary mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-border">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                    {service.priceNote && (
                      <span className="text-xs text-muted-foreground">{service.priceNote}</span>
                    )}
                  </div>
                  {service.pricePackage && (
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-foreground">{service.pricePackage}</span>
                      {service.pricePackageNote && (
                        <span className="text-xs text-muted-foreground">{service.pricePackageNote}</span>
                      )}
                    </div>
                  )}
                </div>

                <Button 
                  className="w-full mt-4" 
                  variant="outline"
                  asChild
                >
                  <a href="#contact">Solicitar orçamento</a>
                </Button>
              </div>
            );
          })}
        </div>

        {/* Outros Serviços */}
        {otherServices.length > 0 && (
          <>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-2">
                Outros <span className="text-gradient">serviços</span>
              </h3>
              <p className="text-muted-foreground text-sm">
                Também ofereço soluções em marketing, programação e automação.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherServices.map((service, index) => {
                const Icon = iconMap[service.icon] || Code;
                return (
                  <div
                    key={service.id}
                    className="group glass rounded-2xl p-6 card-hover"
                    style={{ animationDelay: `${(videoServices.length + index) * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
