import { useEffect, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { EASE, MICRO, TRANSITION } from "../motion";
import { SLOTS, heldLabel, type Slot } from "../data";
import { asset } from "../assets";
import { Header } from "./Header";
import { CheckIcon } from "./icons";

type HeroProps = {
  heldSlot: Slot | null;
  onHold: (slot: Slot) => void;
};

export function Hero({ heldSlot, onHold }: HeroProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 240, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawY, { stiffness: 240, damping: 24, mass: 0.5 });
  const [tiltOn, setTiltOn] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setTiltOn(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const handleMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!tiltOn) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(py * -8);
    rawY.set(px * 8);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Header />

      <div className="hero-media">
        <img
          className="hero-img"
          src={asset("images/hero-clinic.webp")}
          width={2200}
          height={1467}
          alt="A smiling patient with a dentist and a dental nurse in a bright treatment room."
          decoding="async"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">Northgate Dental, Altrincham</p>
          <h1 className="hero-title" id="hero-title">
            Dental care without the wait.
          </h1>
          <p className="hero-lead">
            Same-week appointments. Prices you see before you sit down. A dentist
            who explains every step.
          </p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#book">
              Book an appointment
            </a>
            <a className="btn btn-line" href="tel:+441615550128">
              Call 0161 555 0128
            </a>
          </div>
          <p className="hero-note">
            Open Monday to Saturday. Emergencies seen the same day when we can.
          </p>
          <a className="hero-scroll" href="#why" aria-label="Scroll to why people switch">
            <span>Scroll</span>
            <span className="hero-scroll-line" aria-hidden="true" />
          </a>
        </div>

        <div className="slot-wrap">
          <motion.aside
            className="slot-card"
            aria-label="Next available appointments"
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
          >
            <div className="slot-card-head">
              <h2>Next available</h2>
              <p>Pick a time and we will hold it for you.</p>
            </div>

            <ul className="slot-list">
              {SLOTS.map((slot) => {
                const picked = heldSlot?.id === slot.id;
                return (
                  <li className={`slot${picked ? " is-picked" : ""}`} key={slot.id}>
                    {picked && (
                      <motion.span
                        className="slot-picked-bg"
                        layoutId="held-slot"
                        transition={{ duration: TRANSITION, ease: EASE }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="slot-when">
                      <span className="slot-date">{slot.date}</span>
                      <span className="slot-time">{slot.time}</span>
                    </span>
                    <button
                      type="button"
                      className={`slot-btn${picked ? " is-picked" : ""}`}
                      aria-pressed={picked}
                      aria-label={
                        picked
                          ? `${slot.date} at ${slot.time}, held. Press to release.`
                          : `Hold ${slot.date} at ${slot.time}`
                      }
                      onClick={() => onHold(slot)}
                    >
                      {picked && (
                        <motion.span
                          className="slot-tick"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: MICRO, ease: EASE }}
                          aria-hidden="true"
                        >
                          <CheckIcon />
                        </motion.span>
                      )}
                      {picked ? "Held" : "Hold"}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="slot-foot">
              <AnimatePresence mode="wait" initial={false}>
                {heldSlot ? (
                  <motion.div
                    key={heldSlot.id}
                    className="slot-foot-inner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: MICRO, ease: EASE }}
                  >
                    <span className="slot-held">Held: {heldLabel(heldSlot)}</span>
                    <a className="slot-finish" href="#book">
                      Finish booking
                    </a>
                  </motion.div>
                ) : (
                  <motion.p
                    key="empty"
                    className="slot-empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: MICRO, ease: EASE }}
                  >
                    Hold a time and it will be added to your request.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
