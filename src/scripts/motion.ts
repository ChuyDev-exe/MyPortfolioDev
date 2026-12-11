import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);
gsap.config({ nullTargetWarn: false }); // no todas las páginas tienen todos los elementos

/** Animaciones de entrada y de scroll. Con "reducir movimiento" no se crea ninguna. */
export function startMotion() {
	gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
		const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

		// Títulos letra por letra
		all("[data-split]").forEach((title) => {
			const { chars } = SplitText.create(title, { type: "words,chars", mask: "chars", charsClass: "char" });
			gsap.set(title, { opacity: 1 });
			gsap.from(chars, {
				yPercent: 140,
				rotate: 8,
				duration: 1.1,
				ease: "expo.out",
				stagger: 0.028,
				scrollTrigger: { trigger: title, start: "top 92%" },
			});
		});

		// Texto que se decodifica
		all("[data-scramble]").forEach((element) =>
			gsap.to(element, {
				duration: 1.2,
				scrambleText: { text: "{original}", chars: "01<>/{}[]=+*#", speed: 0.5 },
				scrollTrigger: { trigger: element, start: "top 92%" },
			})
		);

		// Bloques y filas que aparecen al entrar en pantalla
		gsap.set("[data-reveal]", { y: 32 });
		ScrollTrigger.batch("[data-reveal]", {
			start: "top 92%",
			once: true,
			onEnter: (elements) =>
				gsap.to(elements, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.09 }),
		});

		// Portada: los nombres se separan y todo se desvanece
		all(".hero").forEach((hero) => {
			const [first, last] = hero.querySelectorAll("h1 > span");
			const exit = gsap.timeline({
				defaults: { ease: "none" },
				scrollTrigger: { trigger: hero, start: "top top", end: "bottom 20%", scrub: 0.5 },
			});
			exit.to(hero, { opacity: 0, y: -60 }, 0.2);
			if (first && last) exit.to(first, { xPercent: -10 }, 0).to(last, { xPercent: 22 }, 0);
		});

		// Experiencia: la línea avanza y enciende cada pad
		all(".timeline").forEach((timeline) => {
			gsap.fromTo(
				timeline,
				{ "--progress": 0 },
				{
					"--progress": 1,
					ease: "none",
					scrollTrigger: { trigger: timeline, start: "top 60%", end: "bottom 60%", scrub: true },
				}
			);
			gsap.utils.toArray<HTMLElement>(".pad", timeline).forEach((pad) =>
				gsap.from(pad, {
					backgroundColor: "#33383b",
					scale: 0.6,
					rotate: -90,
					duration: 0.4,
					scrollTrigger: { trigger: pad, start: "top 60%", toggleActions: "play none none reverse" },
				})
			);
		});

		// Proyectos: la tarjeta cubierta se encoge y se oscurece
		const stacked = [...document.querySelectorAll(".stack li")].some((li) => getComputedStyle(li).position === "sticky");
		const cards = stacked ? all(".stack article") : []; // en pantallas bajas no se apilan
		cards.slice(0, -1).forEach((card, i) =>
			gsap.fromTo(
				card,
				{ scale: 1, filter: "brightness(1)" },
				{
					scale: 0.93,
					filter: "brightness(0.5)",
					ease: "none",
					scrollTrigger: { trigger: cards[i + 1], start: "top 60%", end: "top 15%", scrub: true },
				}
			)
		);

		// Párrafo que se ilumina palabra por palabra
		all("[data-ink]").forEach((text) => {
			const { words } = SplitText.create(text, { type: "words" });
			gsap.from(words, {
				opacity: 0.15,
				ease: "none",
				stagger: 0.1,
				scrollTrigger: { trigger: text, start: "top 80%", end: "bottom 50%", scrub: true },
			});
		});

		// Nombre del pie
		all("[data-drift]").forEach((text) =>
			gsap.from(text, {
				x: 160,
				opacity: 0,
				ease: "none",
				scrollTrigger: { trigger: text, start: "top bottom", end: "max", scrub: 0.5 },
			})
		);

		// Progreso de lectura
		if (document.querySelector(".read-progress")) {
			gsap.to(".read-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
		}
	});
}
