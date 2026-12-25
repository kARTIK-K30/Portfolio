import {motion} from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {PROFILE} from '../data/profile';
import {MagneticButton} from './MagneticButton';
import {SectionHeading} from './SectionHeading';

interface ContactSectionProps {
  motionEnabled: boolean;
}

export function ContactSection({motionEnabled}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setCopyFeedback('Email copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
        setCopyFeedback(null);
      }, 2600);
    } catch {
      setCopyFeedback('Select and copy: ' + PROFILE.email);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim() || `Portfolio inquiry from ${trimmedName || 'visitor'}`;
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormError('Please enter your name and message before opening your email client.');
      return;
    }

    const bodyLines = [
      `Hi Kartik,`,
      ``,
      trimmedMessage,
      ``,
      `— ${trimmedName}${trimmedEmail ? ` (${trimmedEmail})` : ''}`,
    ].join('\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setFormNotice(
      'Opening your default email client with your prefilled message. If nothing opened, copy kakartikkumar916@gmail.com directly.'
    );
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SectionHeading
          index="07"
          title="Contact Terminal"
          subtitle="Reach out directly for internships, data science collaborations, hackathons, or technical conversations."
          motionEnabled={motionEnabled}
        />

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Direct communication channels */}
          <motion.div
            initial={motionEnabled ? {opacity: 0, y: 18} : false}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="armor-panel flex h-full flex-col justify-between rounded-2xl p-7 md:p-8">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#d9a441] uppercase">
                  Direct Channels
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#d4cfc5]">
                  Based in {PROFILE.location}. Currently open to internships, learning opportunities, and collaborative engineering projects.
                </p>

                <div className="mt-7 space-y-3">
                  {/* Email direct link + Copy */}
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-[#0b0c10] p-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 flex-1 items-center gap-3 text-sm font-medium text-[#f4efe4] transition-colors hover:text-[#f4d078]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#c9231b]" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#d9a441]/38 bg-[#181a22] px-3 py-1.5 text-xs font-semibold text-[#f3e6ca] transition-colors hover:border-[#f4d078]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#f4d078]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#d9a441]" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  {copyFeedback && (
                    <p role="status" className="px-1 text-xs font-medium text-[#f4d078]">
                      {copyFeedback}
                    </p>
                  )}

                  {/* Explicit Email Me button */}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="chamfer-sm flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#f4d078]/55 bg-gradient-to-r from-[#b81e17] to-[#84120d] px-4 py-2.5 text-sm font-semibold text-[#fff6e5] transition-all hover:border-[#fff0be]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Me</span>
                  </a>

                  {PROFILE.showPhonePublicly && (
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="flex min-h-[52px] items-center justify-between rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm font-medium text-[#f2ece2] transition-all hover:border-[#d9a441]/45 hover:bg-[#14161e]"
                    >
                      <span className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-[#d9a441]" />
                        <span>Phone</span>
                      </span>
                      <span className="font-mono text-xs text-[#aba498] tabular-nums">
                        {PROFILE.phone}
                      </span>
                    </a>
                  )}

                  {/* GitHub */}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm font-medium text-[#f2ece2] transition-all hover:border-[#d9a441]/45 hover:bg-[#14161e]"
                  >
                    <span className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-[#d9a441]" />
                      <span>GitHub</span>
                    </span>
                    <span className="font-mono text-xs text-[#aba498]">
                      {PROFILE.githubUsername}
                    </span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-xl border border-white/10 bg-[#0b0c10] px-4 py-3 text-sm font-medium text-[#f2ece2] transition-all hover:border-[#d9a441]/45 hover:bg-[#14161e]"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-[#d9a441]" />
                      <span>LinkedIn</span>
                    </span>
                    <span className="font-mono text-xs text-[#aba498]">
                      kartik-kumar
                    </span>
                  </a>
                </div>
              </div>

              <p className="mt-8 border-t border-white/8 pt-4 text-xs text-[#9e978b]">
                Submitting the message form opens your email client with everything prefilled — no third-party server collects your message.
              </p>
            </div>
          </motion.div>

          {/* Prefilled Mailto Message Form */}
          <motion.div
            initial={motionEnabled ? {opacity: 0, y: 18} : false}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="armor-panel h-full rounded-2xl p-7 md:p-8">
              <p className="text-xs font-medium tracking-[0.12em] text-[#d9a441] uppercase">
                Compose Message
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#d8d2c7]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Verma"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-white/12 bg-[#0b0c10] px-4 text-sm text-[#f5f0e6] placeholder:text-[#787268] focus:border-[#d9a441] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#d8d2c7]"
                    >
                      Your email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-white/12 bg-[#0b0c10] px-4 text-sm text-[#f5f0e6] placeholder:text-[#787268] focus:border-[#d9a441] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#d8d2c7]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity or project collaboration"
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-white/12 bg-[#0b0c10] px-4 text-sm text-[#f5f0e6] placeholder:text-[#787268] focus:border-[#d9a441] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#d8d2c7]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick note about the role, event, or idea..."
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#0b0c10] px-4 py-3 text-sm text-[#f5f0e6] placeholder:text-[#787268] focus:border-[#d9a441] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#ff938a]">
                    {formError}
                  </p>
                )}

                {formNotice && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#d9a441]/30 bg-[#d9a441]/10 px-4 py-3 text-xs leading-relaxed text-[#f7dca0]"
                  >
                    {formNotice}
                  </p>
                )}

                <div className="pt-1">
                  <MagneticButton enabled={motionEnabled}>
                    <button
                      type="submit"
                      className="chamfer-sm inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 border border-[#f4d078]/60 bg-gradient-to-r from-[#c9231b] via-[#b01c15] to-[#7e110c] px-7 py-3 text-sm font-semibold text-[#fff7e8] transition-all hover:border-[#fff0be] hover:shadow-[0_0_24px_rgba(201,35,27,0.4)]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
