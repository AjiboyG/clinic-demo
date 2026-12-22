import { useState } from "react";
import { MotionConfig } from "motion/react";
import { EASE, NARRATIVE } from "./motion";
import { holdMessage, type Slot } from "./data";
import { SampleBar } from "./components/SampleBar";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { WhySwitch } from "./components/WhySwitch";
import { Treatments } from "./components/Treatments";
import { Prices } from "./components/Prices";
import { Visit } from "./components/Visit";
import { Quote } from "./components/Quote";
import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";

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
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero heldSlot={heldSlot} onHold={handleHold} />
        <Ticker />
        <WhySwitch />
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
    </MotionConfig>
  );
}
