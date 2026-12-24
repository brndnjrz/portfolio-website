import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { contact } from "../constants";
import { reveal } from "../utils/motion";
import { Section, SectionHeading } from "./Section";

const EMPTY_FORM = { name: "", email: "", message: "" };

const inputClass =
  "w-full rounded-2xl bg-white/[0.04] px-5 py-4 text-[16px] text-white placeholder:text-white/35 ring-1 ring-white/10 transition focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-accent-soft";

const Field = ({ label, id, children }) => (
  <div className="flex flex-col gap-2.5">
    <label htmlFor={id} className="text-[14px] font-medium text-white/80">
      {label}
    </label>
    {children}
  </div>
);

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Brandon Fabian-Juarez",
          from_email: form.email,
          to_email: "brndnjrz2075@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setForm(EMPTY_FORM);
    } catch (error) {
      console.error("Contact form failed to send:", error);
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <Section
      id="contact"
      aria-labelledby="contact-title"
      data-nav-theme="dark"
      className="bg-black py-24 md:py-36"
    >
      <motion.div {...reveal()}>
        <SectionHeading
          dark
          align="center"
          eyebrow={contact.eyebrow}
          title={<span id="contact-title">{contact.title}</span>}
          body={contact.body}
        />
      </motion.div>

      <motion.form {...reveal(0.15)} onSubmit={handleSubmit} className="mx-auto mt-14 max-w-2xl space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Name" id="contact-name">
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className={inputClass}
            />
          </Field>
          <Field label="Email" id="contact-email">
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={inputClass}
            />
          </Field>
        </div>
        <Field label="Message" id="contact-message">
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={form.message}
            onChange={handleChange}
            placeholder="What's on your mind?"
            className={`${inputClass} resize-y`}
          />
        </Field>

        <div className="flex flex-col-reverse items-center gap-4 pt-2 sm:flex-row sm:justify-between">
          <p role="status" aria-live="polite" className="min-h-[1.5rem] text-[15px]">
            {status === "sent" && <span className="text-emerald-400">Thanks, your message is on its way.</span>}
            {status === "error" && (
              <span className="text-accent-soft">Something went wrong. Please try again in a moment.</span>
            )}
          </p>
          <button
            type="submit"
            disabled={sending}
            className={`${styles.pillPrimary} ${styles.focusRing} disabled:cursor-wait disabled:opacity-60`}
          >
            {sending ? "Sending..." : "Send message"}
          </button>
        </div>
      </motion.form>
    </Section>
  );
};

export default Contact;
