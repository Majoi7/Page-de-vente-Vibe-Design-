const items = [
  {
    title: "Formation vidéo structurée en modules",
    text: "Un parcours progressif, du premier visuel à l'identité de marque complète, à suivre à votre rythme.",
  },
  {
    title: "Mes outils et mes prompts exacts",
    text: "La bibliothèque de prompts prête à l'emploi que j'utilise personnellement, pour gagner des heures dès le premier jour.",
  },
  {
    title: "L'accès au Bootcamp Amphix",
    text: "Une communauté active où vos visuels sont commentés et corrigés, pour progresser plus vite qu'en solo.",
  },
  {
    title: "Mon contact personnel",
    text: "Un accès direct pour poser vos questions et débloquer les points qui vous freinent.",
  },
  {
    title: "Des ressources pratiques",
    text: "Fichiers, modèles et supports complémentaires pensés pour faciliter chaque étape de l'apprentissage.",
  },
];

export default function WhatsIncluded() {
  return (
    <section className="included section">
      <div className="container included__grid">
        <div className="included__intro">
          <span className="eyebrow">Contenu de l'offre</span>
          <h2>Tout ce qu'il vous faut pour passer à l'action.</h2>
          <p>
            Pas seulement des vidéos à regarder : une méthode, des outils prêts à l'emploi et un
            accompagnement pour appliquer ce que vous apprenez.
          </p>
        </div>

        <ul className="included__list">
          {items.map((item) => (
            <li key={item.title}>
              <span className="check" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8.5L6.2 11.5L13 4.5" stroke="#193620" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .included__grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 64px;
        }
        .included__intro h2 {
          margin-top: 16px;
          font-size: clamp(26px, 3.2vw, 36px);
        }
        .included__intro p {
          margin-top: 18px;
          color: var(--text-muted);
          font-size: 16px;
          max-width: 380px;
        }
        .included__list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .included__list li {
          display: flex;
          gap: 18px;
          align-items: flex-start;
        }
        .check {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--vert-neon);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 2px;
        }
        .included__list h3 {
          font-size: 17px;
          color: var(--blanc);
        }
        .included__list p {
          margin-top: 6px;
          color: var(--text-muted);
          font-size: 15px;
        }
        @media (max-width: 800px) {
          .included__grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </section>
  );
}
