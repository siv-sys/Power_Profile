import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { sendMessage } from '@/lib/contact';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<'sent' | 'drafted' | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setResult(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and a short note.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSending(true);
    const outcome = await sendMessage({ name, email, message });
    setSending(false);
    if (outcome === 'failed') {
      setError(`That didn't send. Email me directly at ${profile.email}.`);
    } else {
      setResult(outcome);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-dim/85 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg bg-surface-container border border-outline-variant rounded-sm shadow-[0_24px_64px_rgba(0,0,0,0.75)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md p-gutter-lg border-b border-outline-variant">
          <div>
            <span className="font-label text-label-sm uppercase text-accent block mb-1">
              Direct Note
            </span>
            <h2
              id="contact-modal-title"
              className="font-body text-headline-md text-on-surface"
            >
              Send {profile.name} a message
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close message dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high border border-outline-variant text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {result ? (
          <div className="p-gutter-xl flex flex-col items-start gap-gutter-md">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-container text-on-primary-container">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-body text-headline-sm text-on-surface">{result === 'sent' ? 'Message sent' : 'Your message is ready'}</h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {result === 'sent' ? (
                  <>Thanks, {name}. I&apos;ll reply by email.</>
                ) : (
                  <>
                    Thanks, {name}. Your email app should now be open with this message. If it
                    isn&apos;t, write to{' '}
                    <a href={`mailto:${profile.email}`} className="text-accent underline underline-offset-4">
                      {profile.email}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface hover:border-outline font-body text-label-lg transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md" noValidate>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-label text-label-sm uppercase text-on-surface-variant"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus:border-accent font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-label text-label-sm uppercase text-on-surface-variant"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus:border-accent font-body text-body-md"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="font-label text-label-sm uppercase text-on-surface-variant"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are you building?"
                className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:outline-none focus:border-accent font-body text-body-md resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="font-body text-body-sm text-error">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded-sm bg-surface-container-high border border-outline-variant text-on-surface hover:border-outline font-body text-label-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-sm bg-primary text-on-primary hover:bg-primary-container font-body text-label-lg transition-colors"
              >
                {sending ? 'Sending' : 'Send message'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
