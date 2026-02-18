const PainSection = () => (
  <section className="section-spacing bg-warm">
    <div className="container-narrow text-center">
      <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-10">
        Você reconhece essa dor?
      </h2>

      <div className="space-y-5 text-lg text-foreground leading-relaxed">
        <p>Reuniões de família onde o silêncio pesa mais que as palavras.</p>
        <p>Datas importantes que passam sem um telefonema.</p>
        <p>A sensação de que você está perdendo alguém que ainda está ali.</p>
        <p>A culpa de não saber o que fez de errado.</p>
        <p>O medo de que o tempo só esteja piorando tudo.</p>
      </div>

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
