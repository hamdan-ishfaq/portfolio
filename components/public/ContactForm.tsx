'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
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

const FIELD = 'w-full px-4 py-3 text-base text-on-surface aria-[invalid=true]:border-error';

export function ContactForm({ settings }: { settings: GlobalSettings | null }) {
  const { t } = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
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

  const direct = [
    settings?.email
      ? {
          label: settings.email,
          href: `mailto:${settings.email}`,
          icon: EnvelopeSimpleIcon,
          external: false,
        }
      : null,
    settings?.linkedin
      ? {
          label: t('common.linkedin'),
          href: settings.linkedin,
          icon: LinkedinLogoIcon,
          external: true,
        }
      : null,
    settings?.github
      ? { label: t('common.github'), href: settings.github, icon: GithubLogoIcon, external: true }
      : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <section className="page-container section-block" id="contact">
      <div
        className="glass glass-lit grid grid-cols-1 gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14"
        data-reveal="glass"
      >
        <div className="flex flex-col lg:col-span-5">
          <h2 className="type-section max-w-[15ch]">{t('contact.title')}</h2>
          <p className="type-lead mt-6">{t('contact.lead')}</p>

          {direct.length > 0 ? (
            <div className="mt-12 lg:mt-auto lg:pt-12">
              <p className="type-label">{t('contact.direct')}</p>
              <ul className="mt-3 divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
                {direct.map(({ label, href, icon: Icon, external }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-3 py-3.5 text-[1rem] font-medium text-on-surface"
                    >
                      <Icon size={19} className="text-primary" />
                      <span className="link-underline min-w-0 flex-1 truncate">{label}</span>
                      <ArrowUpRightIcon
                        size={16}
                        className="transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
              {settings?.email ? (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-secondary mt-5 inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium"
                >
                  {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                  <span aria-live="polite">
                    {copied ? t('contact.emailCopied') : t('contact.copyEmail')}
                  </span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 lg:col-span-7" noValidate>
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
    </section>
  );
}
