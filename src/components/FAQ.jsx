import { useState } from "react";

const faqs = [
  {
    q: "Je n'ai aucune notion de design, est-ce vraiment fait pour moi ?",
    a: "Oui. La formation part du principe que vous n'avez jamais utilisé d'outil de design. Chaque module montre la manipulation exacte, à l'écran, sans prérequis technique.",
  },
  {
    q: "Ai-je besoin d'un abonnement ou d'un logiciel payant ?",
    a: "Les outils utilisés sont indiqués clairement dans chaque module, avec des alternatives lorsque c'est possible. L'objectif est que vous puissiez démarrer avec un budget minimal.",
  },
  {
    q: "Combien de temps pour voir des résultats ?",
    a: "La plupart des étudiants produisent leur premier visuel abouti dès les premiers modules. La progression vers un branding complet dépend du rythme que vous mettez.",
  },
  {
    q: "Qu'est-ce que le Bootcamp Amphix ?",
    a: "C'est la communauté qui accompagne les étudiants de la formation : vous y partagez vos visuels et recevez des retours concrets pour progresser.",
  },
  {
    q: "Le tarif promotionnel va-t-il vraiment augmenter ?",
    a: "Oui. Une fois le compte à rebours terminé, l'offre repasse à son prix normal. Les personnes ayant déjà acheté conservent leur accès sans changement.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq section">
      <div className="container faq__grid">
        <div className="faq__intro">
          <span className="eyebrow">Questions fréquentes</span>
          <h2>Avant de vous lancer.</h2>
        </div>

        <div className="faq__list">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? "is-open" : ""}`} key={item.q}>
                <button
                  className="faq__question"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden="true">{isOpen ? "–" : "+"}</span>
                </button>
                {isOpen && <p className="faq__answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .faq__grid {
          display: grid;
          grid-template-columns: 0.7fr 1.3fr;
          gap: 48px;
        }
        .faq__intro h2 {
          margin-top: 16px;
          font-size: clamp(26px, 3.2vw, 34px);
        }
        .faq__list {
          display: flex;
          flex-direction: column;
        }
        .faq__item {
          border-top: 1px solid var(--border-soft);
        }
        .faq__item:last-child {
          border-bottom: 1px solid var(--border-soft);
        }
        .faq__question {
          width: 100%;
          background: none;
          border: none;
          color: var(--blanc);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 24px 0;
          font-size: 16.5px;
          text-align: left;
        }
        .faq__question:focus-visible {
          outline: 2px solid var(--vert-neon);
          outline-offset: 4px;
        }
        .faq__icon {
          font-family: var(--font-mono);
          font-size: 20px;
          color: var(--vert-neon);
          flex-shrink: 0;
        }
        .faq__answer {
          padding: 0 0 26px;
          color: var(--text-muted);
          max-width: 640px;
          font-size: 15px;
        }
        @media (max-width: 800px) {
          .faq__grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
}
