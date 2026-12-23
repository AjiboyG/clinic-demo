import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { TREATMENTS } from "../data";
import { asset } from "../assets";
import { Reveal } from "./Reveal";

export function Treatments() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", () => {
    const middle = window.innerHeight * 0.5;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((node, index) => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - middle);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActive((current) => (current === best ? current : best));
  });

  const current = TREATMENTS[active];

  return (
    <section className="treatments" id="treatments" aria-labelledby="treatments-title">
      <div className="container treatments-grid">
        <Reveal className="treatments-aside">
          <p className="label">Treatments</p>
          <h2 className="h2" id="treatments-title">
            Everything a family needs, under one roof.
          </h2>
          <p className="section-intro">
            From a routine check-up to implants, our dentists and hygienists work
            as one team. You get one plan, one price, and no surprises.
          </p>
          <div className="treatments-now" aria-hidden="true">
            <span className="treatments-now-label">In view</span>
            <strong className="treatments-now-name">{current.name}</strong>
            <span className="treatment-dots">
              {TREATMENTS.map((item, index) => (
                <span
                  key={item.id}
                  className={index === active ? "is-on" : ""}
                />
              ))}
            </span>
          </div>
        </Reveal>

        <div className="treatment-list">
          {TREATMENTS.map((item, index) => (
            <Reveal key={item.id}>
              <article
                className="treatment-card"
                data-active={index === active ? "true" : "false"}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
              >
                <figure className="treatment-media">
                  <img
                    src={asset(item.image)}
                    width={960}
                    height={720}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="treatment-body">
                  <h3>{item.name}</h3>
                  <p className="treatment-desc">{item.description}</p>
                  <div className="treatment-meta">
                    <p className="treatment-price">{item.price}</p>
                    <p className="treatment-time">{item.duration}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
