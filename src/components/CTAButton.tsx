interface CTAButtonProps {
  className?: string;
}

const CTAButton = ({ className = "" }: CTAButtonProps) => (
  <a
    href="https://pay.kiwify.com.br/zmnMHZx"
    className={`block w-full rounded-lg bg-cta px-8 py-4 text-center font-sans text-lg font-semibold tracking-wide text-cta-foreground transition-all duration-250 hover:brightness-110 animate-gentle-glow ${className}`}
    onClick={() => window.fbq?.("trackCustom", "CTA_Click")}
  >
    👉 QUERO RECONSTRUIR MINHA RELAÇÃO AGORA
  </a>
);

export default CTAButton;
