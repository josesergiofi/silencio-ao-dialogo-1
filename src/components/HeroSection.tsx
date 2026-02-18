import heroBg from "@/assets/hero-bg.jpg";
import CTAButton from "./CTAButton";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    />
    <div className="absolute inset-0 bg-background/80" />
    <div className="container-narrow relative z-10 text-center py-20">
      <h1 className="font-serif text-4xl md:text-5xl font-medium text-foreground mb-8 fade-in text-balance leading-tight">
        Seu filho está vivo…<br />
        <span className="text-primary">Mas parece que você o perdeu.</span>
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground mb-10 fade-in fade-in-delay-1 text-balance leading-relaxed">
        Reconstrua a conexão emocional antes que o silêncio se torne permanente.<br className="hidden md:block" />
        Um guia prático com atividades diárias para restaurar proximidade, diálogo e vínculo verdadeiro.
      </p>
      <div className="fade-in fade-in-delay-2">
        <CTAButton />
      </div>
    </div>
  </section>
);

export default HeroSection;
