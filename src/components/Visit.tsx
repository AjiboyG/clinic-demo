import { asset } from "../assets";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Book a time that suits you",
    body: "Book online in a minute or call the practice. We hold your slot straight away.",
  },
  {
    number: "02",
    title: "Meet your dentist",
    body: "A full check, a clear explanation, and a written plan with prices. You decide what happens next.",
  },
  {
    number: "03",
    title: "Get treated, then stay well",
    body: "Treatment at a pace you are happy with, and a reminder when your next check is due.",
  },
];

export function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="label">Your visit</p>
          <h2 className="h2" id="visit-title">
            Simple from the first phone call.
          </h2>
          <p className="section-intro">
            No paperwork on the day. No pressure to say yes.
          </p>
        </Reveal>

        <div className="visit-grid">
          <div className="steps">
            {STEPS.map((step, index) => (
              <Reveal key={step.number} className="step" delay={index * 0.08}>
                <span className="step-num">{step.number}</span>
                <div className="step-body">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="visit-figure" delay={0.12}>
            <figure className="photo photo--visit">
              <img
                src={asset("images/treatment-room.webp")}
                width={1200}
                height={1800}
                alt="A clean, bright dental treatment room."
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
