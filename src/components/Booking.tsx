import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, TRANSITION } from "../motion";
import {
  BOOKING_TIMES,
  BOOKING_TREATMENTS,
  heldLabel,
  holdMessage,
  type Slot,
} from "../data";
import { CheckIcon } from "./icons";
import { Reveal } from "./Reveal";

type BookingProps = {
  heldSlot: Slot | null;
  message: string;
  onMessageChange: (value: string) => void;
};

type Errors = {
  name?: string;
  phone?: string;
};

type Confirmed = {
  name: string;
  phone: string;
  treatment: string;
  time: string;
  note: string;
  slot: Slot | null;
};

const POINTS = [
  "Same-week appointments, including Saturday mornings",
  "A written plan and price before treatment starts",
  "Emergencies: call 0161 555 0128 and we will do our best to see you that day",
];

export function Booking({ heldSlot, message, onMessageChange }: BookingProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState(BOOKING_TREATMENTS[0]);
  const [time, setTime] = useState(BOOKING_TIMES[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<Confirmed | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!name.trim()) nextErrors.name = "Add your name so we know who to ask for.";
    if (!phone.trim()) {
      nextErrors.phone = "Add a phone number so the practice can call you back.";
    }
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }

    setConfirmed({
      name: name.trim(),
      phone: phone.trim(),
      treatment,
      time,
      note: message.trim(),
      slot: heldSlot,
    });
  };

  const reset = () => {
    setConfirmed(null);
    setName("");
    setPhone("");
    setTreatment(BOOKING_TREATMENTS[0]);
    setTime(BOOKING_TIMES[0]);
    setErrors({});
    onMessageChange(heldSlot ? holdMessage(heldSlot) : "");
  };

  return (
    <section className="section booking" id="book" aria-labelledby="book-title">
      <div className="container booking-grid">
        <Reveal className="booking-copy">
          <p className="label">Book</p>
          <h2 className="display-l" id="book-title">
            Find your appointment.
          </h2>
          <p className="section-intro">
            Send this form and we will call you back within one working hour to
            confirm.
          </p>
          <ul className="booking-points">
            {POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="booking-card" delay={0.08}>
          <AnimatePresence mode="wait" initial={false}>
            {confirmed ? (
              <motion.div
                key="confirmed"
                className="booking-confirm"
                role="status"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: TRANSITION, ease: EASE }}
              >
                <span className="confirm-tick" aria-hidden="true">
                  <CheckIcon />
                </span>
                <h3
                  ref={(node) => {
                    node?.focus();
                  }}
                  tabIndex={-1}
                >
                  Request noted, {confirmed.name.split(" ")[0]}.
                </h3>
                <p className="confirm-lead">
                  This is a sample form, so nothing was sent. On a real Northgate
                  Dental site, your request would reach the practice inbox.
                </p>
                <dl className="confirm-list">
                  <div>
                    <dt>Name</dt>
                    <dd>{confirmed.name}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{confirmed.phone}</dd>
                  </div>
                  <div>
                    <dt>Treatment</dt>
                    <dd>{confirmed.treatment}</dd>
                  </div>
                  <div>
                    <dt>Preferred time</dt>
                    <dd>{confirmed.time}</dd>
                  </div>
                  {confirmed.slot && (
                    <div>
                      <dt>Held slot</dt>
                      <dd>{heldLabel(confirmed.slot)}</dd>
                    </div>
                  )}
                  {confirmed.note && (
                    <div>
                      <dt>Message</dt>
                      <dd>{confirmed.note}</dd>
                    </div>
                  )}
                </dl>
                <button type="button" className="btn btn-ghost" onClick={reset}>
                  Send another request
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="booking-form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: TRANSITION, ease: EASE }}
              >
                <div className="form-row">
                  <div className={`field${errors.name ? " has-error" : ""}`}>
                    <label htmlFor="name">Your name</label>
                    <input
                      ref={nameRef}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Smith"
                      value={name}
                      required
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (errors.name) {
                          setErrors((previous) => ({
                            ...previous,
                            name: undefined,
                          }));
                        }
                      }}
                    />
                    {errors.name && (
                      <p className="field-error" id="name-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className={`field${errors.phone ? " has-error" : ""}`}>
                    <label htmlFor="phone">Phone number</label>
                    <input
                      ref={phoneRef}
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="07123 456789"
                      value={phone}
                      required
                      aria-invalid={errors.phone ? true : undefined}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        if (errors.phone) {
                          setErrors((previous) => ({
                            ...previous,
                            phone: undefined,
                          }));
                        }
                      }}
                    />
                    {errors.phone && (
                      <p className="field-error" id="phone-error">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="field">
                    <label htmlFor="treatment">What do you need?</label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={treatment}
                      onChange={(event) => setTreatment(event.target.value)}
                    >
                      {BOOKING_TREATMENTS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="time">Preferred time</label>
                    <select
                      id="time"
                      name="time"
                      value={time}
                      onChange={(event) => setTime(event.target.value)}
                    >
                      {BOOKING_TIMES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="message">Anything we should know?</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="For example: a tooth has been aching since Sunday."
                    value={message}
                    onChange={(event) => onMessageChange(event.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-submit">
                  Request my appointment
                </button>
                <p className="form-fine">
                  Sample form. Nothing is sent. On a real site, this reaches the
                  practice inbox.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
