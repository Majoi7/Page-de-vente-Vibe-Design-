const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL || "https://jeho.com";

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__logo">
          Vibe<span>Design</span>Academy
        </div>
        <a
          className="btn btn-primary header__cta"
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Accéder à la formation
        </a>
      </div>

      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 50;
          backdrop-filter: blur(10px);
          background: rgba(25, 54, 32, 0.85);
          border-bottom: 1px solid var(--border-soft);
        }
        .header__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 18px;
          padding-bottom: 18px;
        }
        .header__logo {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 18px;
          letter-spacing: -0.01em;
        }
        .header__logo span {
          color: var(--vert-neon);
        }
        .header__cta {
          padding: 12px 22px;
          font-size: 14px;
        }
        @media (max-width: 560px) {
          .header__cta {
            padding: 10px 16px;
            font-size: 13px;
          }
        }
      `}</style>
    </header>
  );
}
