import { asset } from "../assets";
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
              <div className="quote-person">
                <img
                  className="quote-avatar"
                  src={asset("images/smile-avatar.webp")}
                  width={168}
                  height={168}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="quote-person-text">
                  <span className="quote-name">Sarah M. Patient since 2021</span>
                  <span className="quote-note">
                    Example testimonial for this sample site.
                  </span>
                </span>
              </div>
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
