import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, TRANSITION } from "../motion";
import { PRICES, TREATMENTS } from "../data";
import { Reveal } from "./Reveal";

export function Prices() {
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
    <section className="prices" id="prices" aria-labelledby="prices-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="label">Prices</p>
          <h2 className="h2" id="prices-title">
            Our main prices, in the open.
          </h2>
          <p className="section-intro">
            These are the usual fees. After your examination you get a written
            plan with the exact cost before anything begins.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="price-picker">
            <div
              className="price-tabs"
              role="tablist"
              aria-label="Choose a treatment"
              aria-orientation="vertical"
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
                    id={`price-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="price-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`price-tab${selected ? " is-active" : ""}`}
                    onClick={() => setActive(index)}
                  >
                    <span>{item.name}</span>
                    <span className="price-tab-mark" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div
              className="price-panel"
              role="tabpanel"
              id="price-panel"
              aria-labelledby={`price-tab-${current.id}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  className="price-panel-inner"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: TRANSITION, ease: EASE }}
                >
                  <div className="price-panel-head">
                    <h3>{current.name}</h3>
                    <p className="price-duration">{current.duration}</p>
                  </div>
                  <p className="price-amount">
                    <small>from</small>
                    {current.amount}
                  </p>
                  <div className="price-includes">
                    <p className="price-includes-title">What is included</p>
                    <ul>
                      {current.includes.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <a className="price-cta" href="#book">
                    Book this treatment
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="price-more">
            <details className="price-full">
              <summary>See the full price list</summary>
              <div className="price-table-wrap">
                <table className="price-table">
                  <caption className="sr-only">
                    Northgate Dental main prices
                  </caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Treatment</th>
                      <th scope="col">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICES.map((row) => (
                      <tr key={row.name}>
                        <th scope="row">{row.name}</th>
                        <td>{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            <p className="prices-note">
              Payment plans are available for treatments over £400. We accept
              card, bank transfer and cash.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
