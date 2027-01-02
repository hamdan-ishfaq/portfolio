'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckIcon, CopyIcon } from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { Toy } from '@/components/ui/Toy';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { submitContactForm } from '@/lib/actions/contact';
import { sendContactEmail } from '@/lib/email-client';
import { useLocale } from '@/components/providers/LocaleProvider';

type ContactFormValues = {
  name: string;
  email: string;
  company?: string;
  message: string;
};

const FIELD = 'w-full px-4 py-3 text-base text-on-surface aria-[invalid=true]:border-error';

export function ContactForm({ settings }: { settings: GlobalSettings | null }) {
  const { t } = useLocale();
  const [phase, setPhase] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);
  const [outcome, setOutcome] = useState<{ ok: boolean; text: string } | null>(null);
  const toast = useToast();
  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(1, t('contact.validation.nameRequired')).max(100),
        email: z.email(t('contact.validation.emailRequired')),
        company: z.string().max(100).optional(),
        message: z.string().min(20, t('contact.validation.messageMin')).max(2000),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    if (phase === 'sending') return;
    setPhase('sending');
    setOutcome(null);
    let sent = false;
    const failed = { ok: false, text: t('contact.failed', { email: settings?.email ?? '' }) };
    try {
      const res = await submitContactForm(data);
      if (res.success) {
        try {
          await sendContactEmail({
            from_name: data.name,
            from_email: data.email,
            company: data.company,
            message: data.message,
          });
        } catch (emailErr) {
          console.warn('[contact] Email notification failed:', emailErr);
        }
        sent = true;
        setOutcome({ ok: true, text: t('contact.success') });
        reset();
      } else if (res.error === 'rate_limited') {
        setOutcome({ ok: false, text: t('contact.rateLimited') });
      } else {
        setOutcome(failed);
      }
    } catch {
      setOutcome(failed);
    } finally {
      setPhase(sent ? 'sent' : 'idle');
      if (sent) setTimeout(() => setPhase('idle'), 2000);
    }
  };

  async function copyEmail() {
    if (!settings?.email) return;
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; show the address so it can be copied by hand.
      toast.show(settings.email, 'info');
    }
  }

  const profiles = [
    settings?.linkedin ? { label: t('common.linkedin'), href: settings.linkedin } : null,
    settings?.github ? { label: t('common.github'), href: settings.github } : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <section className="page-container scroll-mt-20 pt-[var(--ds-card-gap)]" id="contact">
      <div className="card grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 className="type-hero max-w-[11em]">{t('contact.title')}</h2>
          <p className="mt-5 max-w-[32em] text-[1.25rem]">{t('contact.lead')}</p>
          {settings?.email ? (
            <div className="mt-7 flex items-center gap-2">
              <a
                href={`mailto:${settings.email}`}
                className="text-link min-w-0 text-[1.25rem] break-all sm:text-[1.5rem]"
              >
                {settings.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? t('contact.emailCopied') : t('contact.copyEmail')}
                className="press inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-[var(--ds-chip-bg)]"
              >
                <span className="icon-swap" aria-hidden="true">
                  <CopyIcon size={20} data-on={!copied} />
                  <CheckIcon size={20} weight="bold" data-on={copied} />
                </span>
              </button>
            </div>
          ) : null}
          <div className="mt-1 flex flex-wrap gap-x-7">
            {profiles.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {label}
              </a>
            ))}
          </div>
          <Toy kind="envelope" className="mt-6 h-56 max-w-md sm:h-64" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-semibold">
                {t('contact.name')}
              </label>
              <input
                id="name"
                autoComplete="name"
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
                {...register('name')}
                className={FIELD}
                placeholder={t('contact.namePlaceholder')}
              />
              {errors.name ? (
                <p id="name-error" className="text-error">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-semibold">
                {t('contact.email')}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                {...register('email')}
                className={FIELD}
                placeholder={t('contact.emailPlaceholder')}
              />
              {errors.email ? (
                <p id="email-error" className="text-error">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="company" className="font-semibold">
              {t('contact.company')}
            </label>
            <input
              id="company"
              autoComplete="organization"
              {...register('company')}
              className={FIELD}
              placeholder={t('contact.companyPlaceholder')}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-semibold">
              {t('contact.message')}
            </label>
            <textarea
              id="message"
              rows={5}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'message-error' : undefined}
              {...register('message')}
              className={`${FIELD} resize-y`}
              placeholder={t('contact.messagePlaceholder')}
            />
            {errors.message ? (
              <p id="message-error" className="text-error">
                {errors.message.message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            busy={phase === 'sending'}
            phase={phase}
            className="send-button w-full sm:w-auto"
          >
            <span className="send-fill" aria-hidden="true" />
            {/* The labels share one cell, so the button keeps its width. */}
            <span className="send-labels">
              <span data-on={phase === 'idle'}>{t('contact.send')}</span>
              <span data-on={phase === 'sending'}>{t('common.sending')}</span>
              <span data-on={phase === 'sent'}>
                <CheckIcon size={22} weight="bold" aria-hidden="true" />
                <span className="sr-only">{t('contact.send')}</span>
              </span>
            </span>
          </Button>
          <p role="status" className="min-h-[1.5em] font-semibold text-pretty">
            {outcome?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
