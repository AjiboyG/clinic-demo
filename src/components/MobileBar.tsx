import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, TRANSITION } from "../motion";
import { SLOTS, heldLabel, type Slot } from "../data";

type MobileBarProps = {
  heldSlot: Slot | null;
};

export function MobileBar({ heldSlot }: MobileBarProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const book = document.getElementById("book");
      const bookTop = book
        ? book.getBoundingClientRect().top + window.scrollY
        : Number.POSITIVE_INFINITY;
      const y = window.scrollY;
      setShown(
        y > window.innerHeight * 0.65 && y + window.innerHeight < bookTop + 80,
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const slot = heldSlot ?? SLOTS[0];

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="mobile-bar"
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ duration: TRANSITION, ease: EASE }}
        >
          <div className="mobile-bar-inner">
            <span className="mobile-bar-text">
              <span className="mobile-bar-label">
                {heldSlot ? "Held for you" : "Next available"}
              </span>
              <span className="mobile-bar-slot">{heldLabel(slot)}</span>
            </span>
            <a className="btn btn-solid btn-small" href="#book">
              Book
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
