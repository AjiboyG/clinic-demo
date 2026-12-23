import { Reveal } from "./Reveal";

const FACTS = [
  {
    big: "Same week",
    small: "Most new patients get an appointment in the same week, often within two working days.",
  },
  {
    big: "Open Saturday",
    small: "Saturday morning appointments, 8:30 to 13:30, every week.",
  },
  {
    big: "Same day",
    small: "Emergencies seen the same day when we can. Call 0161 555 0128 first.",
  },
];

export function Band() {
  return (
    <section className="band" aria-label="Northgate Dental at a glance">
      <div className="container band-grid">
        {FACTS.map((fact, index) => (
          <Reveal key={fact.big} className="band-item" delay={index * 0.08}>
            <p className="band-big">{fact.big}</p>
            <p className="band-small">{fact.small}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
