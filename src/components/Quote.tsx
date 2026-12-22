import { Reveal } from "./Reveal";

export function Quote() {
  return (
    <section className="quote" aria-label="Example patient quote">
      <div className="container">
        <Reveal>
          <blockquote className="quote-block">
            <p>
              “I had put off the dentist for years. They explained everything,
              showed me the cost first, and not once did I feel judged. My whole
              family comes here now.”
            </p>
            <footer>
              <span className="quote-name">Sarah M. Patient since 2021</span>
              <span className="quote-note">
                Example quote for a sample clinic.
              </span>
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
