import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, NARRATIVE, TRANSITION } from "../motion";
import { NAV_ITEMS } from "../data";
import { Monogram } from "./icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand"
            href="#top"
            aria-label="Northgate Dental, Altrincham. Back to top."
          >
            <Monogram />
            <span className="brand-text">
              <span className="brand-name">Northgate Dental</span>
              <span className="brand-place">Altrincham</span>
            </span>
          </a>

          <div className="header-actions">
            <a className="btn btn-solid btn-small" href="#book">
              Book
            </a>
            <button
              ref={buttonRef}
              type="button"
              className={`menu-btn${open ? " is-open" : ""}`}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="menu-line" />
              <span className="menu-line" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: TRANSITION, ease: EASE }}
          >
            <div className="container menu-top">
              <span className="menu-brand">Northgate Dental</span>
              <button
                type="button"
                className="menu-btn is-open"
                aria-label="Close menu"
                onClick={close}
              >
                <span className="menu-line" />
                <span className="menu-line" />
              </button>
            </div>

            <nav className="container menu-nav" aria-label="Main">
              {NAV_ITEMS.map((item, index) => (
                <motion.a
                  key={item.href}
                  className="menu-link"
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: NARRATIVE,
                    ease: EASE,
                    delay: 0.06 + index * 0.05,
                  }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="container menu-foot">
              <p>
                Open Monday to Saturday.{" "}
                <a href="tel:+441615550128">0161 555 0128</a>
              </p>
              <p>14 Northgate Road, Altrincham, WA14 1QR</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
