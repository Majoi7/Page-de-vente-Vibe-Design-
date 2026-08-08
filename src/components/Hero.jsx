const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL || "https://jeho.com";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="badge">Formation vidéo — places promotionnelles limitées</span>
          <h1 className="hero__title">
            Créez des visuels de niveau graphiste, <span>sans être graphiste.</span>
          </h1>
          <p className="hero__subtitle">
            Vibe Design Academy vous apprend, étape par étape, à produire des designs professionnels
            avec l'IA : visuels de marque, logos, sketchnotes et identité complète — même si vous
            partez de zéro.
          </p>
          <div className="hero__actions">
            <a
              className="btn btn-primary"
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Acheter la formation vidéo
            </a>
            <a className="btn btn-ghost" href="#programme">
              Voir le programme
            </a>
          </div>
          <p className="hero__note">Accès immédiat après achat — aucune compétence requise pour commencer.</p>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="canvas">
            <div className="canvas__bar">
              <span />
              <span />
              <span />
            </div>
            <div className="canvas__body">
              <div className="layer layer--a" />
              <div className="layer layer--b" />
              <div className="layer layer--c" />
              <div className="cursor">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2 2L18 9L10.5 10.5L9 18L2 2Z" fill="#BBFD2B" stroke="#193620" strokeWidth="1" />
                </svg>
              </div>
            </div>
            <div className="canvas__swatches">
              <span style={{ background: "#49A859" }} />
              <span style={{ background: "#BBFD2B" }} />
              <span style={{ background: "#E7DD00" }} />
              <span style={{ background: "#1F1E1E" }} />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          padding: 72px 0 96px;
          overflow: hidden;
        }
        .hero__grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 56px;
          align-items: center;
        }
        .hero__title {
          margin-top: 24px;
          font-size: clamp(36px, 5vw, 60px);
          color: var(--blanc);
        }
        .hero__title span {
          color: var(--vert-neon);
        }
        .hero__subtitle {
          margin-top: 22px;
          font-size: 18px;
          color: var(--text-muted);
          max-width: 520px;
        }
        .hero__actions {
          margin-top: 34px;
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .hero__note {
          margin-top: 18px;
          font-size: 13px;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        .hero__visual {
          display: flex;
          justify-content: center;
        }
        .canvas {
          width: 100%;
          max-width: 420px;
          background: var(--noir);
          border: 1px solid var(--border-soft);
          border-radius: 10px;
          box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          transform: rotate(-2deg);
        }
        .canvas__bar {
          display: flex;
          gap: 6px;
          padding: 12px 14px;
          border-bottom: 1px solid var(--border-soft);
        }
        .canvas__bar span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
        }
        .canvas__body {
          position: relative;
          height: 260px;
          margin: 20px;
          background: linear-gradient(155deg, #24522f, #163a20);
          border-radius: 6px;
          overflow: hidden;
        }
        .layer {
          position: absolute;
          border-radius: 4px;
        }
        .layer--a {
          width: 60%;
          height: 34%;
          top: 14%;
          left: 10%;
          background: rgba(187, 253, 43, 0.9);
          animation: float 6s ease-in-out infinite;
        }
        .layer--b {
          width: 40%;
          height: 24%;
          bottom: 16%;
          left: 18%;
          background: rgba(231, 221, 0, 0.85);
          animation: float 7s ease-in-out infinite 0.4s;
        }
        .layer--c {
          width: 30%;
          height: 46%;
          top: 26%;
          right: 8%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.25);
          animation: float 8s ease-in-out infinite 0.8s;
        }
        .cursor {
          position: absolute;
          bottom: 18px;
          right: 22px;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .canvas__swatches {
          display: flex;
          gap: 10px;
          padding: 0 20px 20px;
        }
        .canvas__swatches span {
          width: 22px;
          height: 22px;
          border-radius: 5px;
          border: 1px solid rgba(255, 255, 255, 0.15);
        }

        @media (prefers-reduced-motion: reduce) {
          .layer { animation: none; }
        }

        @media (max-width: 900px) {
          .hero__grid {
            grid-template-columns: 1fr;
          }
          .hero__visual {
            order: -1;
          }
          .canvas {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
