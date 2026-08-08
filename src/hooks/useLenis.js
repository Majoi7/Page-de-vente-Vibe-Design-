import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Initialise Lenis (https://github.com/darkroomengineering/lenis) et fait
 * tourner sa boucle requestAnimationFrame pendant toute la vie du composant
 * qui l'appelle (typiquement App.jsx, une seule fois).
 *
 * Respecte prefers-reduced-motion : si l'utilisateur a demandé moins
 * d'animations dans son système, le scroll natif du navigateur est conservé.
 */
export default function useLenis() {
    const lenisRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return undefined;

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.2,
        });

        lenisRef.current = lenis;

        let rafId;

        function raf(time) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }
        rafId = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    return lenisRef;
}