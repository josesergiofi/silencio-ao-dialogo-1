const FooterSection = () => (
  <footer className="py-10 bg-background border-t border-border">
    <div className="container-narrow text-center text-sm text-muted-foreground space-y-2">
      <p className="font-serif italic">
        "Deus restaura o que parecia perdido."
      </p>
      <p className="mt-4">
        © {new Date().getFullYear()} Do Silêncio ao Diálogo. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default FooterSection;
