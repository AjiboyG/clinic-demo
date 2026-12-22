import { Monogram } from "./icons";

const HOURS = [
  { days: "Mon to Thu", hours: "8:00 to 18:00" },
  { days: "Friday", hours: "8:00 to 16:00" },
  { days: "Saturday", hours: "8:30 to 13:30" },
  { days: "Sunday", hours: "Closed" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-clinic">
            <a className="brand brand--footer" href="#top" aria-label="Back to top">
              <Monogram />
              <span className="brand-text">
                <span className="brand-name">Northgate Dental</span>
                <span className="brand-place">Altrincham</span>
              </span>
            </a>
            <address>
              14 Northgate Road
              <br />
              Altrincham, WA14 1QR
              <br />
              <a href="tel:+441615550128">0161 555 0128</a>
              <br />
              <a href="mailto:hello@northgatedental.example">
                hello@northgatedental.example
              </a>
            </address>
          </div>

          <div>
            <h2 className="footer-title">Opening hours</h2>
            <dl className="hours">
              {HOURS.map((row) => (
                <div key={row.days}>
                  <dt>{row.days}</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="footer-riel">
            <h2 className="footer-title">Ready for a site like this?</h2>
            <p>
              Riel Labs builds websites for clinics in the UK and Nigeria. You own
              the domain and the site.
            </p>
            <a
              className="footer-link"
              href="https://riellabs.ng"
              target="_blank"
              rel="noopener noreferrer"
            >
              riellabs.ng
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Sample website. Northgate Dental is an example clinic, not a real
            practice.
          </p>
          <p>Design and build by Riel Labs Services.</p>
        </div>
      </div>
    </footer>
  );
}
