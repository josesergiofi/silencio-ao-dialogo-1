const VSLSection = () => (
  <section className="section-spacing bg-background">
    <div className="container-narrow">
      {/* Video placeholder */}
      <div className="aspect-video rounded-xl overflow-hidden bg-secondary mb-12 shadow-lg flex items-center justify-center">
        <div className="text-center text-muted-foreground">
          <div className="text-5xl mb-3">▶</div>
          <p className="font-serif text-lg italic">Assista ao vídeo</p>
        </div>
      </div>

      {/* VSL Script in scannable text */}
      <div className="space-y-6 text-center text-lg leading-relaxed text-foreground">
        <p>Você já tentou ligar… e ele não atendeu?</p>
        <p>Já mandou mensagem… e ficou no vácuo?</p>
        <p>Já quis dizer "eu te amo"… mas a palavra travou?</p>
        <p className="text-muted-foreground text-base">— — —</p>
        <p>Você não está sozinho. E não é culpa só sua.</p>
        <p>
          Existe um caminho — e ele não começa com uma conversa difícil.
          <br />
          Começa com uma <strong className="text-primary">mudança de postura</strong>.
        </p>
        <p>
          O ebook <em className="font-serif">"Do Silêncio ao Diálogo"</em> foi criado para pais e mães que amam profundamente,
          mas não sabem mais como se conectar.
        </p>
        <p className="font-serif text-xl text-primary italic">
          Sua relação ainda pode florescer.
        </p>
      </div>
    </div>
  </section>
);

export default VSLSection;
