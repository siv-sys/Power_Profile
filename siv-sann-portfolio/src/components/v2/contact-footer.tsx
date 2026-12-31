import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { Build } from '@/components/build';
import { profile, socials } from '@/data/portfolio';
import { copyText } from '@/lib/utils';

interface ContactFooterProps {
  onOpenMessageModal: () => void;
}

export function ContactFooter({ onOpenMessageModal }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const Icon = copied ? Check : Copy;

  const handleCopyEmail = async () => {
    if (!(await copyText(profile.email))) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      data-section="contact"
      className="pt-12 pb-28 md:pb-12 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-page-margin flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
        <Build className="w-fit" bodyClassName="flex flex-col gap-gutter-xs" tone="purple">
          <span className="font-label text-label-sm uppercase text-accent">04 — Contact</span>
          <h2 className="font-body text-headline-md text-on-surface">Tell me what you&apos;re building.</h2>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            {profile.location}
          </span>
        </Build>

        <Build className="w-fit" bodyClassName="flex flex-wrap items-center gap-gutter-md" tone="blue">
          <button
            type="button"
            onClick={handleCopyEmail}
            data-cursor-hint={copied ? 'Copied!' : 'Copy Email'}
            className="inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-sm bg-primary text-on-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors whitespace-nowrap shrink-0"
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span aria-live="polite" className="font-body text-label-lg">
              {copied ? 'Copied' : profile.email}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMessageModal}
            data-cursor-hint="Write Note"
            className="inline-flex items-center justify-center gap-2 px-gutter-md py-3 rounded-sm bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span className="font-body text-label-lg">Send note</span>
          </button>

          {socials
            .filter((s) => s.url)
            .map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-md uppercase text-on-surface-variant hover:text-accent transition-colors py-3"
              >
                {s.label} ↗
              </a>
            ))}
        </Build>
      </div>
    </footer>
  );
}
