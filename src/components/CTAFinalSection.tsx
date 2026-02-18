import CTAButton from "./CTAButton";

const CTAFinalSection = () => (
  <section id="checkout" className="section-spacing bg-warm">
    <div className="container-narrow text-center">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
        Você pode continuar esperando…
      </h2>
      <p className="font-serif text-2xl text-primary italic mb-12">
        Ou pode começar a reconstruir hoje.
      </p>

      <CTAButton />

      <p className="mt-6 text-sm text-muted-foreground">
        Pagamento seguro • Acesso imediato • Garantia de 7 dias
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
        <img src="/icons/google-secure.svg" alt="Google Seguro" className="h-8 w-auto" />
      </div>

    </div>
  </section>
);

export default CTAFinalSection;
