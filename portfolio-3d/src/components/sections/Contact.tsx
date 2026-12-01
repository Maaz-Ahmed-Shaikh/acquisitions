"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(values: {
  name: string;
  email: string;
  message: string;
}): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email.";
  }
  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 12) {
    errors.message = "Please write at least a short note.";
  }
  return errors;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentHint, setSentHint] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate({ name, email, message });
    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSentHint(true);
  };

  return (
    <section id="contact" className="relative section-pad py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--hero-glow),_transparent_55%)]" />
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something durable."
        description="Open to cloud, DevOps, and backend conversations. Form opens your mail client — nothing is stored on this site."
      />

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <a
            href={`mailto:${profile.email}`}
            className="block font-display text-xl text-ink-100 transition hover:text-signal sm:text-2xl"
          >
            {profile.email}
          </a>
          <p className="text-ink-500">{profile.phone}</p>
          <p className="text-ink-500">{profile.location}</p>
          <div className="flex flex-wrap gap-4 pt-2 font-mono text-[11px] uppercase tracking-[0.18em]">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-ink-500 hover:text-signal"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-ink-500 hover:text-signal"
            >
              LinkedIn
            </a>
            <a
              href={profile.resumePath}
              download
              className="text-ink-500 hover:text-signal"
            >
              Resume PDF
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          noValidate
          className="glass space-y-5 rounded-2xl p-6 sm:p-8"
        >
          <div>
            <label htmlFor="name" className="eyebrow">
              Name
            </label>
            <input
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[var(--glass-border)] bg-ink-950/70 px-4 py-3 text-ink-100 outline-none transition placeholder:text-ink-500 focus:border-signal/60"
              autoComplete="name"
              placeholder="Your name"
            />
            {errors.name ? (
              <p className="mt-1.5 text-sm text-ember">{errors.name}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="email" className="eyebrow">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[var(--glass-border)] bg-ink-950/70 px-4 py-3 text-ink-100 outline-none transition placeholder:text-ink-500 focus:border-signal/60"
              autoComplete="email"
              placeholder="you@example.com"
            />
            {errors.email ? (
              <p className="mt-1.5 text-sm text-ember">{errors.email}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="message" className="eyebrow">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full resize-y rounded-xl border border-[var(--glass-border)] bg-ink-950/70 px-4 py-3 text-ink-100 outline-none transition placeholder:text-ink-500 focus:border-signal/60"
              placeholder="What are you building?"
            />
            {errors.message ? (
              <p className="mt-1.5 text-sm text-ember">{errors.message}</p>
            ) : null}
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-signal py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-950 transition hover:bg-signal-deep sm:w-auto sm:px-10"
          >
            Send message
          </button>
          {sentHint ? (
            <p className="text-sm text-ink-500">
              Opening your mail client to reach {profile.email}…
            </p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
}
