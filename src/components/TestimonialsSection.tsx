import { Star } from "lucide-react";

const testimonials = [
  {
    text: "Depois de 3 anos sem conversar direito com minha filha, segui as atividades do guia. Na segunda semana, ela me ligou. Chorei como não chorava há anos.",
    name: "Maria C., 58 anos",
  },
  {
    text: "Eu achava que pedir perdão era fraqueza. O livro me mostrou que é a coisa mais corajosa que um pai pode fazer.",
    name: "José R., 63 anos",
  },
  {
    text: "Minha mãe me enviou este ebook. Li com resistência, mas cada página parecia escrita sobre nós. Hoje conversamos toda semana.",
    name: "Ana L., 34 anos",
  },
];

const TestimonialsSection = () => (
  <section className="section-spacing bg-warm">
    <div className="container-narrow">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground text-center mb-12">
        Histórias de quem recomeçou
      </h2>

      <div className="space-y-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="rounded-xl bg-card p-8 shadow-sm border border-border"
          >
            <div className="mb-3 flex items-center justify-center gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  className="h-4 w-4 fill-current"
                  strokeWidth={0}
                />
              ))}
            </div>
            <p className="text-lg italic text-foreground leading-relaxed mb-4">
              "{t.text}"
            </p>
            <p className="text-sm font-medium text-primary">{t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
