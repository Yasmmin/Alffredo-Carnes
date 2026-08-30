import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { momentCardsData } from "../data/categories";

/* ──────────────────────────────────────────────────
   Animated progress fill inside each dot indicator
   ────────────────────────────────────────────────── */
function ProgressBar({ active, duration }: { active: boolean; duration: number }) {
  return (
    <span className="mc2-progress-bar">
      <motion.span
        className="mc2-progress-fill"
        key={active ? "run" : "reset"}
        initial={{ scaleX: 0 }}
        animate={active ? { scaleX: 1 } : { scaleX: 0 }}
        transition={active ? { duration: duration / 1000, ease: "linear" } : { duration: 0 }}
      />
    </span>
  );
}

const AUTOPLAY_MS = 5000;

export function MomentGrid() {
  const reduceMotion = useReducedMotion();
  // selectedIndex = the CENTER slide (Embla align:"center")
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: "center",       // ← center the active slide in the viewport
    containScroll: false,  // allow side-peek on both ends
    dragFree: false,
    loop: true,
    skipSnaps: false,
  });

  /* ── keep selectedIndex in sync with Embla's centered slide ── */
  const syncState = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncState();
    emblaApi.on("select", syncState);
    emblaApi.on("reInit", syncState);
    return () => {
      emblaApi.off("select", syncState);
      emblaApi.off("reInit", syncState);
    };
  }, [emblaApi, syncState]);

  /* ── auto-play: pauses on hover / reduced-motion ── */
  const startTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => emblaApi?.scrollNext(), AUTOPLAY_MS);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isHovered || reduceMotion) return;
    startTimer();
    emblaApi.on("select", startTimer);
    return () => {
      emblaApi.off("select", startTimer);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [emblaApi, isHovered, reduceMotion, startTimer]);

  const scrollTo = (i: number) => emblaApi?.scrollTo(i);

  return (
    <div
      className="mc2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >

      {/* ════════════════════════════════════
          HEADER — title + description only.
          NO controls, NO arrows here.
          ════════════════════════════════════ */}
      <header className="mc2__header">
        <p className="eyebrow">Para cada ocasião</p>
        <h2 className="mc2__heading">Escolha pelo momento</h2>
        <p className="mc2__intro">
          Seleções pensadas para{" "}
          <em>o churrasco</em>, a <em>rotina</em> e os <em>encontros</em> à mesa.
        </p>
      </header>

      {/* ════════════════════════════════════
          BODY — ← [carrossel] →
          Arrows sit laterally, centered on
          the card height.
          ════════════════════════════════════ */}
      <div className="mc2__body">
        {/* LEFT ARROW */}
        <button
          type="button"
          className="mc2__arrow"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Card anterior"
        >
          <ArrowLeft aria-hidden="true" />
        </button>

        {/* CAROUSEL VIEWPORT */}
        <div
          className="mc2__viewport"
          ref={viewportRef}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Seleções por ocasião"
        >
          <div className="mc2__track" role="list">
            {momentCardsData.map(([title, text, href, cls], index) => {
              const isActive = index === selectedIndex;
              return (
                <div
                  className="mc2__slide"
                  role="listitem"
                  aria-label={`${index + 1} de ${momentCardsData.length}`}
                  key={title}
                >
                  <Link
                    href={href}
                    className={`mc2-card${isActive ? " mc2-card--active" : ""}`}
                  >
                    {/* Background image */}
                    <span className={`mc2-card__media ${cls}`} aria-hidden="true" />

                    {/* Gradient overlay (heavier on inactive) */}
                    <span className="mc2-card__overlay" aria-hidden="true" />

                    {/* Gold hairline — visible only on active */}
                    <span className="mc2-card__accent" aria-hidden="true" />

                    {/* Card number */}
                    <span className="mc2-card__num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Text content */}
                    <div className="mc2-card__body">
                      <p className="mc2-card__text">{text}</p>
                      <h3 className="mc2-card__title">{title}</h3>
                      <span className="mc2-card__cta">
                        Explorar seleção <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT ARROW */}
        <button
          type="button"
          className="mc2__arrow"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Próximo card"
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>

      {/* ════════════════════════════════════
          FOOTER — progress dots, centered.
          ════════════════════════════════════ */}
      <div className="mc2__footer">
        <div className="mc2__dots" role="tablist" aria-label="Selecionar card">
          {momentCardsData.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === selectedIndex}
              aria-label={`Ir para card ${i + 1}`}
              className={`mc2__dot${i === selectedIndex ? " mc2__dot--active" : ""}`}
              onClick={() => scrollTo(i)}
            >
              <ProgressBar
                active={i === selectedIndex && !isHovered && !reduceMotion}
                duration={AUTOPLAY_MS}
              />
            </button>
          ))}
        </div>

        {/* Mobile counter (shows on small screens instead of dots) */}
        <p className="mc2__counter" aria-live="polite" aria-atomic="true">
          <span>{String(selectedIndex + 1).padStart(2, "0")}</span>
          {" / "}
          <span>{String(momentCardsData.length).padStart(2, "0")}</span>
        </p>
      </div>

    </div>
  );
}
