import { Check } from "lucide-react";

const items = [
  "Reuniões de família onde o silêncio pesa mais que as palavras.",
  "Datas importantes que passam sem um telefonema.",
  "A sensação de que você está perdendo alguém que ainda está ali.",
  "A culpa de não saber o que fez de errado.",
  "O medo de que o tempo só esteja piorando tudo.",
];

const PainSection = () => (
  <section className="section-spacing bg-warm">
    <div className="container-narrow text-center">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-10">
        Você reconhece essa dor?
      </h2>

      <ul className="space-y-5 text-left max-w-2xl mx-auto">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-lg text-foreground leading-relaxed">
            <Check className="mt-1 h-5 w-5 shrink-0 text-primary" strokeWidth={2.5} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Highlighted card */}
      <div className="mt-12 rounded-xl bg-highlight border border-accent/20 px-8 py-8 shadow-sm">
        <p className="font-serif text-2xl md:text-3xl italic text-foreground leading-snug">
          "Eu amo, mas não consigo me conectar."
        </p>
      </div>

      <p className="mt-10 text-muted-foreground text-base">
        Se você sentiu isso ao ler, este guia foi escrito para você.
      </p>
    </div>
  </section>
);

export default PainSection;
