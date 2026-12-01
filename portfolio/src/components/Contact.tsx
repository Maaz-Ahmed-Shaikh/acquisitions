import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { contactClosing, profile } from '../data/content';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'ready'>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio contact from ${values.name.trim()}`
    );
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('ready');
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-24 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl"
          >
            Let&apos;s build something reliable.
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">{contactClosing}</p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-3"
          >
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 transition hover:border-[var(--accent)]"
            >
              <Mail className="text-[var(--accent)]" size={18} aria-hidden />
              <span className="text-sm text-[var(--text)] break-all">
                {profile.email}
              </span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 transition hover:border-[var(--accent)]"
            >
              <LinkedInIcon className="text-[var(--accent)]" size={18} />
              <span className="text-sm text-[var(--text)]">LinkedIn</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-4 transition hover:border-[var(--accent)]"
            >
              <GitHubIcon className="text-[var(--accent)]" size={18} />
              <span className="text-sm text-[var(--text)]">GitHub</span>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-2 block font-medium text-[var(--text)]">
                  Name
                </span>
                <input
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={e =>
                    setValues(v => ({ ...v, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <span
                    id="name-error"
                    className="mt-1.5 block text-xs text-[var(--warm)]"
                  >
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="block text-sm">
                <span className="mb-2 block font-medium text-[var(--text)]">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={e =>
                    setValues(v => ({ ...v, email: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <span
                    id="email-error"
                    className="mt-1.5 block text-xs text-[var(--warm)]"
                  >
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            <label className="mt-5 block text-sm">
              <span className="mb-2 block font-medium text-[var(--text)]">
                Message
              </span>
              <textarea
                name="message"
                rows={5}
                value={values.message}
                onChange={e =>
                  setValues(v => ({ ...v, message: e.target.value }))
                }
                className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--text)] outline-none transition focus:border-[var(--accent)]"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <span
                  id="message-error"
                  className="mt-1.5 block text-xs text-[var(--warm)]"
                >
                  {errors.message}
                </span>
              )}
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#04110f] transition hover:brightness-110"
              >
                <Send size={16} aria-hidden />
                Send message
              </button>
              {status === 'ready' && (
                <p className="text-sm text-[var(--text-muted)]" role="status">
                  Opening your email client…
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
