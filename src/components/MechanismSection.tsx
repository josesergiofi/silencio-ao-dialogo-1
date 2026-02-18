import { Check } from "lucide-react";

const items = [
  "Como parar de agir no modo autoridade",
  "Como escutar sem se defender",
  "Como pedir perdão mesmo depois de anos",
  "Como se aproximar sem invadir",
  "Como amar sem tentar corrigir",
];

const MechanismSection = () => (
  <section className="section-spacing bg-background">
    <div className="container-narrow text-center">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">
        A reconexão não começa com conversa.
      </h2>
      <p className="font-serif text-2xl text-primary mb-12 italic">
        Começa com postura.
      </p>

      <ul className="space-y-5 text-left max-w-md mx-auto">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-lg text-foreground">
            <Check className="mt-1 h-5 w-5 shrink-0 text-primary" strokeWidth={2.5} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-14 rounded-xl bg-primary/10 px-8 py-8">
        <p className="font-serif text-2xl text-foreground italic">
          Quando há segurança… o diálogo volta.
        </p>
      </div>
    </div>
  </section>
);

export default MechanismSection;
