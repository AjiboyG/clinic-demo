import { TICKER_ITEMS } from "../data";

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((group) => (
          <div className="ticker-group" key={group}>
            {TICKER_ITEMS.map((item) => (
              <span className="ticker-item" key={item}>
                {item}
                <span className="ticker-sep">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
