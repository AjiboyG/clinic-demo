import { asset } from "../assets";
import { Reveal } from "./Reveal";

const ROWS = [
  {
    title: "Seen within days",
    body: "Most new patients get an appointment in the same week, often within two working days.",
  },
  {
    title: "The price before the chair",
    body: "You get a written plan with the exact cost before any treatment starts.",
  },
  {
    title: "One dentist, start to finish",
    body: "The dentist who examines you does your treatment and knows your history.",
  },
];

export function WhySwitch() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container why-grid">
        <Reveal className="why-intro">
          <p className="label">Why people switch</p>
          <h2 className="display-l" id="why-title">
            Going private should feel simpler than going NHS.
          </h2>
        </Reveal>

        <Reveal className="why-figure" delay={0.08}>
          <figure className="photo photo--why">
            <img
              src={asset("images/clinic-room.webp")}
              width={1600}
              height={1200}
              alt="A dentist talking with a patient in a bright treatment room."
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>

        <div className="why-rows">
          {ROWS.map((row, index) => (
            <Reveal key={row.title} delay={index * 0.06}>
              <div className="why-row">
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
