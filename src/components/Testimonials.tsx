import { Quote } from 'lucide-react';
import { profile } from '@/data/content';

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-transparent to-secondary/20">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            O que os <span className="text-gradient">clientes dizem</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Depoimentos reais de quem já trabalhou comigo e viu resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group glass rounded-2xl p-6 card-hover relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-30 transition-opacity">
                <Quote size={32} className="text-primary" />
              </div>

              <p className="text-foreground mb-4 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-border">
                <p className="text-sm font-medium text-foreground">{testimonial.author}</p>
                {testimonial.isReal && (
                  <span className="text-xs text-primary mt-1 inline-block">✓ Cliente Real</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
