import { useState } from "react";
import { MotionConfig } from "motion/react";
import { EASE, NARRATIVE } from "./motion";
import { holdMessage, type Slot } from "./data";
import { SampleBar } from "./components/SampleBar";
import { Hero } from "./components/Hero";
import { WhySwitch } from "./components/WhySwitch";
import { Band } from "./components/Band";
import { Treatments } from "./components/Treatments";
import { Prices } from "./components/Prices";
import { Visit } from "./components/Visit";
import { Quote } from "./components/Quote";
import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";

export default function App() {
  const [heldSlot, setHeldSlot] = useState<Slot | null>(null);
  const [message, setMessage] = useState("");

  const handleHold = (slot: Slot) => {
    if (heldSlot?.id === slot.id) {
      setMessage((text) => (text === holdMessage(slot) ? "" : text));
      setHeldSlot(null);
      return;
    }
    setMessage(holdMessage(slot));
    setHeldSlot(slot);
  };

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: NARRATIVE, ease: EASE }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SampleBar />
      <main id="main" tabIndex={-1}>
        <Hero heldSlot={heldSlot} onHold={handleHold} />
        <WhySwitch />
        <Band />
        <Treatments />
        <Prices />
        <Visit />
        <Quote />
        <Booking
          heldSlot={heldSlot}
          message={message}
          onMessageChange={setMessage}
        />
      </main>
      <Footer />
      <MobileBar heldSlot={heldSlot} />
    </MotionConfig>
  );
}
