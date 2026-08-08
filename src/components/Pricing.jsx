import CountdownTimer from "./CountdownTimer.jsx";

const CHECKOUT_URL = import.meta.env.VITE_CHECKOUT_URL || "https://jeho.com";

export default function Pricing() {
  return (
    <section className="pricing section" id="offre">
      <div className="container">
        <div className="pricing__card">
          <div className="pricing__left">
            <span className="pricing__flag">Offre de lancement — durée limitée</span>
            <h2>Rejoignez Vibe Design Academy au tarif promotionnel.</h2>
            <p>
              Le prix remonte à sa valeur normale à la fin du compte à rebours. Votre accès, lui,
              reste acquis quel que soit le moment où vous rejoignez la formation.
            </p>
            <CountdownTimer />
          </div>

          <div className="pricing__right">
            <div className="pricing__amounts">
              <span className="pricing__old">Prix normal</span>
              <span className="pricing__new">Tarif promotionnel</span>
            </div>
            <a
              className="btn btn-primary pricing__cta"
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Acheter la formation vidéo
            </a>
            <p className="pricing__secure">Paiement sécurisé — accès immédiat après achat.</p>
          </div>
        </div>
      </div>

      <style>{`
        .pricing__card {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 48px;
          background: linear-gradient(155deg, #1f4a2c, #16321f);
          border: 1px solid var(--border-soft);
          border-radius: 16px;
          padding: 56px;
        }
        .pricing__flag {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--rouge);
        }
        .pricing__left h2 {
          margin-top: 14px;
          font-size: clamp(24px, 3vw, 32px);
          max-width: 460px;
        }
        .pricing__left p {
          margin-top: 14px;
          color: var(--text-muted);
          max-width: 440px;
        }
        .pricing__left .countdown {
          margin-top: 30px;
        }

        .pricing__right {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          border-left: 1px solid var(--border-soft);
          padding-left: 48px;
        }
        .pricing__amounts {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 24px;
        }
        .pricing__old {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
        }
        .pricing__new {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--vert-neon);
        }
        .pricing__cta {
          width: 100%;
        }
        .pricing__secure {
          margin-top: 14px;
          font-size: 12px;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        @media (max-width: 860px) {
          .pricing__card {
            grid-template-columns: 1fr;
            padding: 36px 24px;
          }
          .pricing__right {
            border-left: none;
            border-top: 1px solid var(--border-soft);
            padding-left: 0;
            padding-top: 32px;
            align-items: stretch;
          }
        }
      `}</style>
    </section>
  );
}
