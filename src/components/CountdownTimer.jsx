import { useEffect, useState } from "react";

// Définissez ici la vraie date de fin de promotion.
// Exemple : dans 5 jours à partir du chargement de la page.
function getDeadline() {
  const stored = localStorageSafeGet("vda_deadline");
  if (stored) return new Date(stored);

  const d = new Date();
  d.setDate(d.getDate() + 5);
  localStorageSafeSet("vda_deadline", d.toISOString());
  return d;
}

// Garde-fous simples : le composant fonctionne même sans localStorage disponible.
function localStorageSafeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function localStorageSafeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* no-op */
  }
}

function getTimeLeft(deadline) {
  const diff = Math.max(0, deadline.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer() {
  const [deadline] = useState(getDeadline);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(deadline));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(deadline)), 1000);
    return () => clearInterval(id);
  }, [deadline]);

  const units = [
    { label: "Jours", value: timeLeft.days },
    { label: "Heures", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Sec", value: timeLeft.seconds },
  ];

  return (
    <div className="countdown" role="timer" aria-live="off">
      {units.map((u) => (
        <div className="countdown__unit" key={u.label}>
          <span className="countdown__value">{String(u.value).padStart(2, "0")}</span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}

      <style>{`
        .countdown {
          display: flex;
          gap: 14px;
        }
        .countdown__unit {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: rgba(31, 30, 30, 0.5);
          border: 1px solid rgba(240, 0, 0, 0.35);
          border-radius: 6px;
          padding: 10px 14px;
          min-width: 58px;
        }
        .countdown__value {
          font-family: var(--font-mono);
          font-size: 24px;
          font-weight: 600;
          color: var(--blanc);
        }
        .countdown__label {
          margin-top: 2px;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--rouge);
        }
      `}</style>
    </div>
  );
}
