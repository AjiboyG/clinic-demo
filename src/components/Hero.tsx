import { Fragment, useEffect, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { EASE, MICRO, NARRATIVE, TRANSITION } from "../motion";
import { SLOTS, heldLabel, type Slot } from "../data";
import { asset } from "../assets";
import { CheckIcon } from "./icons";

const HERO_PORTRAIT = asset("images/hero-smile.webp");

type HeroProps = {
  heldSlot: Slot | null;
  onHold: (slot: Slot) => void;
};

const HERO_LINES = ["Dental care", "without", "the wait."];

export function Hero({ heldSlot, onHold }: HeroProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 240, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawY, { stiffness: 240, damping: 24, mass: 0.5 });
  const [tiltOn, setTiltOn] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 980px) and (prefers-reduced-motion: no-preference)",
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
      <div className="hero-disc-wrap">
        <motion.div
          className="hero-disc"
          data-reveal
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: NARRATIVE, delay: 0.08, ease: EASE }}
        >
          <img
            className="hero-disc-photo"
            src={HERO_PORTRAIT}
            width={900}
            height={900}
            alt="A smiling woman with curly hair"
            decoding="async"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="hero-place"
            data-reveal
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: NARRATIVE, delay: 0.04, ease: EASE }}
          >
            <span className="hero-dot" aria-hidden="true" />
            Northgate Dental, Altrincham
          </motion.p>

          <h1 className="hero-title" id="hero-title">
            {HERO_LINES.map((line, index) => (
              <Fragment key={line}>
                <span className="hero-line">
                  <motion.span
                    data-reveal
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: NARRATIVE,
                      delay: 0.1 + index * 0.075,
                      ease: EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <motion.p
            className="hero-lead"
            data-reveal
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: NARRATIVE, delay: 0.36, ease: EASE }}
          >
            Same-week appointments. Prices you see before you sit down. A dentist
            who explains every step.
          </motion.p>

          <motion.div
            className="hero-actions"
            data-reveal
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: NARRATIVE, delay: 0.44, ease: EASE }}
          >
            <a className="btn btn-primary" href="#book">
              Book an appointment
            </a>
            <a className="btn btn-outline" href="tel:+441615550128">
              Call 0161 555 0128
            </a>
          </motion.div>

          <motion.p
            className="hero-note"
            data-reveal
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: NARRATIVE, delay: 0.52, ease: EASE }}
          >
            Open Monday to Saturday. Emergencies seen the same day when we can.
          </motion.p>
        </div>

        <div className="hero-side">
          <motion.div
            className="hero-portrait"
            data-reveal
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: NARRATIVE, delay: 0.24, ease: EASE }}
          >
            <img
              src={HERO_PORTRAIT}
              width={900}
              height={900}
              alt="A smiling woman with curly hair"
              decoding="async"
              loading="eager"
            />
          </motion.div>

        <motion.aside
          className="slot-card"
          aria-label="Next available appointments"
          data-reveal
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: NARRATIVE, delay: 0.46, ease: EASE }}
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
