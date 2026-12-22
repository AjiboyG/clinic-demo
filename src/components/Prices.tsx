import { PRICES } from "../data";
import { Reveal } from "./Reveal";

export function Prices() {
  return (
    <section className="section prices" id="prices" aria-labelledby="prices-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="label">Prices</p>
          <h2 className="display-l" id="prices-title">
            Our main prices, in the open.
          </h2>
          <p className="section-intro">
            These are the usual fees. After your examination you get a written
            plan with the exact cost before anything begins.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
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
          <p className="prices-note">
            Payment plans are available for treatments over £400. We accept card,
            bank transfer and cash.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
