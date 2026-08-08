const skills = [
  {
    n: "01",
    title: "Des visuels professionnels avec l'IA, en partant de zéro",
    text:
      "La méthode complète pour générer des visuels percutants pour vos publications, vos produits digitaux et votre communication, sans passer par un logiciel de design complexe.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 18L12.5 12L16 15.5L20 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="9" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Reproduire et améliorer le style de vos concurrents",
    text:
      "Analysez n'importe quelle référence visuelle et recréez-la à votre couleur, avec vos propres messages, pour vous positionner immédiatement au niveau des meilleurs de votre marché.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
        <path d="M16.2 16.2L23 23" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Transformer vos cours et PDF en sketchnotes illustrées",
    text:
      "Vos contenus texte deviennent des supports dessinés à la main, type bande dessinée pédagogique, pour être enfin lus, retenus et partagés au lieu de dormir dans un dossier.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 4h13l3 3v17H6V4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10 11h8M10 15h8M10 19h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: "04",
    title: "Des logos professionnels avec Figma associé à l'IA",
    text:
      "Le processus exact pour concevoir des logos propres, vectoriels et déclinables, en combinant la précision de Figma à la vitesse de génération de l'IA.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4a5 5 0 000 10 5 5 0 000 10 5 5 0 010-10 5 5 0 010-10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    n: "05",
    title: "Une identité de marque complète, livrable à vos clients",
    text:
      "Charte graphique, palette, typographies, déclinaisons : construisez un branding cohérent et présentable, que ce soit pour votre propre activité ou pour vos clients.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="6" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="16" y="6" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="10" y="16" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
];

export default function SkillsShowcase() {
  return (
    <section className="skills section" id="programme">
      <div className="container">
        <span className="eyebrow">Ce que vous allez savoir faire</span>
        <h2 className="skills__title">
          Cinq compétences pour ne plus jamais dépendre d'un graphiste.
        </h2>

        <div className="skills__list">
          {skills.map((s) => (
            <article className="skill" key={s.n}>
              <div className="skill__index">{s.n}</div>
              <div className="skill__icon">{s.icon}</div>
              <div className="skill__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .skills__title {
          margin-top: 18px;
          font-size: clamp(28px, 3.6vw, 42px);
          max-width: 720px;
        }
        .skills__list {
          margin-top: 56px;
          display: flex;
          flex-direction: column;
        }
        .skill {
          display: grid;
          grid-template-columns: 64px 56px 1fr;
          gap: 24px;
          align-items: start;
          padding: 32px 0;
          border-top: 1px solid var(--border-soft);
        }
        .skill:last-child {
          border-bottom: 1px solid var(--border-soft);
        }
        .skill__index {
          font-family: var(--font-mono);
          font-size: 14px;
          color: var(--vert-neon);
          padding-top: 4px;
        }
        .skill__icon {
          width: 56px;
          height: 56px;
          border-radius: 10px;
          background: var(--bg-elevated);
          border: 1px solid var(--border-soft);
          color: var(--vert-neon);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .skill__body h3 {
          font-size: 20px;
          color: var(--blanc);
          max-width: 620px;
        }
        .skill__body p {
          margin-top: 10px;
          color: var(--text-muted);
          font-size: 15.5px;
          max-width: 620px;
        }
        @media (max-width: 620px) {
          .skill {
            grid-template-columns: 40px 1fr;
          }
          .skill__index { display: none; }
        }
      `}</style>
    </section>
  );
}
