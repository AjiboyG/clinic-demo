import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motion } from "motion/react";
import { EASE, TRANSITION } from "../motion";
import { TREATMENTS } from "../data";
import { Reveal } from "./Reveal";

export function Treatments() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = TREATMENTS[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (active + 1) % TREATMENTS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (active - 1 + TREATMENTS.length) % TREATMENTS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = TREATMENTS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      className="section treatments"
      id="treatments"
      aria-labelledby="treatments-title"
    >
      <div className="container">
        <Reveal className="section-head">
          <p className="label">Treatments</p>
          <h2 className="display-l" id="treatments-title">
            Everything a family needs, under one roof.
          </h2>
          <p className="section-intro">
            From a routine check-up to implants, our dentists and hygienists work
            as one team. You get one plan, one price, and no surprises.
          </p>
        </Reveal>

        <div className="treatments-grid">
          <div
            className="treatment-tabs"
            role="tablist"
            aria-label="Treatments"
            onKeyDown={onKeyDown}
          >
            {TREATMENTS.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`treatment-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="treatment-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`treatment-tab${selected ? " is-active" : ""}`}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                >
                  {selected && (
                    <motion.span
                      className="treatment-tab-bar"
                      layoutId="treatment-bar"
                      transition={{ duration: TRANSITION, ease: EASE }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="treatment-tab-text">{item.name}</span>
                </button>
              );
            })}
          </div>

          <Reveal className="treatment-stage-wrap" delay={0.08}>
            <div
              className="treatment-stage"
              role="tabpanel"
              id="treatment-panel"
              aria-labelledby={`treatment-tab-${current.id}`}
              tabIndex={0}
            >
              <div className="treatment-stack">
                {TREATMENTS.map((item, index) => {
                  const selected = index === active;
                  return (
                    <motion.div
                      key={item.id}
                      className="treatment-panel"
                      initial={false}
                      animate={{ opacity: selected ? 1 : 0 }}
                      transition={{ duration: TRANSITION, ease: EASE }}
                      aria-hidden={!selected}
                      inert={!selected}
                    >
                      <h3>{item.name}</h3>
                      <p className="treatment-desc">{item.description}</p>
                      <div className="treatment-meta">
                        <p className="treatment-price">{item.price}</p>
                        <p className="treatment-time">{item.duration}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
