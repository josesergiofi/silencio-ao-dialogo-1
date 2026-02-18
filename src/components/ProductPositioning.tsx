import { X, Check } from "lucide-react";

const nots = [
  "Um manual de autoajuda genérico",
  "Um curso com dezenas de módulos",
  "Uma terapia online",
  "Um sermão sobre o que você deveria ter feito",
];

const yeses = [
  "Um guia prático e amoroso, escrito com fé",
  "Atividades diárias simples e profundas",
  "Uma jornada de 30 dias para reconstruir vínculo",
  "Um companheiro silencioso nos seus momentos difíceis",
];

const ProductPositioning = () => (
  <section className="section-spacing bg-background">
    <div className="container-narrow">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground text-center mb-12">
        O que é o <em>Do Silêncio ao Diálogo</em>?
      </h2>

      <div className="space-y-8">
        {/* Not */}
        <div className="space-y-4">
          {nots.map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-lg text-muted-foreground">
              <X className="mt-1 h-5 w-5 shrink-0 text-destructive/60" strokeWidth={2} />
              <span>Não é {item.toLowerCase()}</span>
            </div>
          ))}
        </div>

        <div className="h-px bg-border" />

        {/* Yes */}
        <div className="space-y-4">
          {yeses.map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-lg text-foreground">
              <Check className="mt-1 h-5 w-5 shrink-0 text-primary" strokeWidth={2.5} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProductPositioning;
