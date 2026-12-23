'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  PaperPlaneTiltIcon,
} from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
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

const SECONDARY =
  'btn-secondary inline-flex h-12 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-semibold';
const FIELD = 'w-full px-4 py-3 text-base text-on-surface aria-[invalid=true]:border-error';

export function ContactForm({ settings }: { settings: GlobalSettings | null }) {
  const { t } = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [writing, setWriting] = useState(false);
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
    setIsSubmitting(true);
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
        toast.show(t('contact.success'), 'success');
        reset();
      } else if (res.error === 'rate_limited') {
        toast.show(t('contact.rateLimited'), 'error');
      } else {
        toast.show(t('contact.failed'), 'error');
      }
    } catch {
      toast.show(t('contact.unexpected'), 'error');
    } finally {
      setIsSubmitting(false);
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
    settings?.linkedin
      ? { label: t('common.linkedin'), href: settings.linkedin, icon: LinkedinLogoIcon }
      : null,
    settings?.github
      ? { label: t('common.github'), href: settings.github, icon: GithubLogoIcon }
      : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <section className="page-container section-block" id="contact">
      <div className="glass glass-lit p-6 sm:p-12 lg:p-16" data-reveal="glass">
        <h2 className="type-section max-w-[16ch] text-[clamp(2.25rem,5.4vw,4.5rem)]">
          {t('contact.title')}
        </h2>
        <p className="type-lead mt-5">{t('contact.lead')}</p>

        <div className="mt-10 flex flex-wrap gap-2.5">
          {settings?.email ? (
            <>
              <a
                href={`mailto:${settings.email}`}
                className="btn-primary inline-flex h-12 max-w-full items-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold"
              >
                <EnvelopeSimpleIcon size={18} weight="bold" className="shrink-0" />
                <span className="truncate">{settings.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? t('contact.emailCopied') : t('contact.copyEmail')}
                className="btn-secondary inline-flex size-12 items-center justify-center rounded-full"
              >
                {copied ? <CheckIcon size={18} weight="bold" /> : <CopyIcon size={18} />}
              </button>
            </>
          ) : null}
          <button
            type="button"
            aria-expanded={writing}
            aria-controls="contact-form"
            onClick={() => setWriting((value) => !value)}
            className={SECONDARY}
          >
            <PaperPlaneTiltIcon size={18} />
            {t('contact.write')}
          </button>
          {profiles.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={SECONDARY}
            >
              <Icon size={18} />
              {label}
            </a>
          ))}
        </div>

        <div id="contact-form" className="expander" data-open={writing}>
          <div inert={!writing}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="max-w-3xl space-y-5 px-1 pt-10 pb-1"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium">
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
                    <p id="name-error" className="text-sm text-error">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium">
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
                    <p id="email-error" className="text-sm text-error">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="company" className="text-sm font-medium">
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
                <label htmlFor="message" className="text-sm font-medium">
                  {t('contact.message')}
                </label>
                <textarea
                  id="message"
                  rows={6}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  {...register('message')}
                  className={`${FIELD} resize-y`}
                  placeholder={t('contact.messagePlaceholder')}
                />
                {errors.message ? (
                  <p id="message-error" className="text-sm text-error">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full sm:w-auto"
              >
                {isSubmitting ? t('common.sending') : t('contact.send')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
