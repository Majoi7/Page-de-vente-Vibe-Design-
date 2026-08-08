const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL || "https://jeho.com";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__cta">
        <h2>Prêt à créer vos premiers visuels professionnels ?</h2>
        <a
          className="btn btn-primary"
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Acheter la formation vidéo
        </a>
      </div>

      <div className="divider" />

      <div className="container footer__bottom">
        <span className="footer__logo">Vibe Design Academy</span>
        <span className="footer__legal">
          © {new Date().getFullYear()} Vibe Design Academy. Tous droits réservés.
        </span>
      </div>

      <style>{`
        .footer {
          padding-top: 80px;
        }
        .footer__cta {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
          padding-bottom: 72px;
        }
        .footer__cta h2 {
          font-size: clamp(26px, 3.4vw, 40px);
          max-width: 620px;
        }
        .footer__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 28px 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer__logo {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 15px;
        }
        .footer__legal {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-muted);
        }
      `}</style>
    </footer>
  );
}
