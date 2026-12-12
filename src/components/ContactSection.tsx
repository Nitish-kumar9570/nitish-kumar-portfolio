/**
 * ContactSection - Direct Contact Form Powered Exclusively by EmailJS
 * - Real-time client-side validation for Name, Email, and Message
 * - Configured with active EmailJS credentials:
 *   Service ID: service_odx1ups | Template ID: template_vqgq8wb | Public Key: fnWseakJ6gn9yDMwf
 * - Instant visual feedback with error tooltips, success indicators & character counter
 */

import React, { useState, useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Check,
  AlertCircle,
  Copy,
  CheckCheck,
  Send,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
} from 'lucide-react';
import { sendContactEmail } from '../lib/emailService.ts';

// Client-side validation helpers
const validateName = (val: string): string | null => {
  const trimmed = val.trim();
  if (!trimmed) return 'Name is required.';
  if (trimmed.length < 2) return 'Name must be at least 2 characters long.';
  if (trimmed.length > 60) return 'Name cannot exceed 60 characters.';
  const nameRegex = /^[a-zA-Z\u00C0-\u024F\s.'-]+$/;
  if (!nameRegex.test(trimmed)) {
    return 'Name should only contain letters and standard name punctuation.';
  }
  return null;
};

const validateEmail = (val: string): string | null => {
  const trimmed = val.trim();
  if (!trimmed) return 'Email address is required.';
  if (/\s/.test(trimmed)) return 'Email address cannot contain spaces.';
  // Standard RFC 5322 email regex checking for proper domain & TLD
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return 'Please enter a valid email address (e.g. name@domain.com).';
  }
  return null;
};

const validateMessage = (val: string): string | null => {
  const trimmed = val.trim();
  if (!trimmed) return 'Message is required.';
  if (trimmed.length < 10) {
    return `Message must be at least 10 characters (currently ${trimmed.length}/10).`;
  }
  if (trimmed.length > 2000) {
    return 'Message cannot exceed 2000 characters.';
  }
  return null;
};

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Touched state to control when validation errors appear
  const [touched, setTouched] = useState<{
    name: boolean;
    email: boolean;
    message: boolean;
  }>({
    name: false,
    email: false,
    message: false,
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Input refs for automatic focus on error
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  // Real-time validation errors calculated on every stroke
  const nameError = useMemo(() => validateName(name), [name]);
  const emailError = useMemo(() => validateEmail(email), [email]);
  const messageError = useMemo(() => validateMessage(message), [message]);

  const isFormValid = !nameError && !emailError && !messageError;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('nk765435@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched to trigger full validation display
    setTouched({ name: true, email: true, message: true });

    // Enforce real-time validation check before triggering EmailJS
    if (!isFormValid) {
      if (nameError) {
        nameInputRef.current?.focus();
      } else if (emailError) {
        emailInputRef.current?.focus();
      } else if (messageError) {
        messageInputRef.current?.focus();
      }

      setNotification({
        type: 'error',
        text: 'Please correct the highlighted form errors before sending your message.',
      });
      return;
    }

    setIsSending(true);
    setNotification(null);

    try {
      const result = await sendContactEmail({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });

      if (result.success) {
        setNotification({
          type: 'success',
          text: result.message,
        });

        // Reset form inputs & validation touched state upon successful submission
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setTouched({ name: false, email: false, message: false });
      } else {
        throw new Error(result.message || 'Failed to dispatch message.');
      }
    } catch (err: any) {
      setNotification({
        type: 'error',
        text:
          err?.message ||
          'Failed to dispatch email via EmailJS. Please reach out directly to nk765435@gmail.com.',
      });
    } finally {
      setIsSending(false);
    }
  };

  // Helper styles based on field validation status
  const getInputStatusClass = (hasError: boolean, isTouched: boolean) => {
    if (isTouched && hasError) {
      return 'border-red-400 dark:border-red-500 bg-red-50/20 dark:bg-red-950/20 focus:ring-red-400 focus:border-red-400';
    }
    if (isTouched && !hasError) {
      return 'border-emerald-400/80 dark:border-emerald-500/80 bg-emerald-50/10 dark:bg-emerald-950/10 focus:ring-emerald-400 focus:border-emerald-400';
    }
    return 'border-[#DEDCD4] dark:border-[#22324A] bg-[#F6F3EB] dark:bg-[#0B1320] focus:ring-[#1764E8] focus:border-[#1764E8]';
  };

  return (
    <section
      className="max-w-[1440px] mx-auto px-8 lg:px-14 py-20 border-t border-[#DEDCD4] dark:border-[#22324A] transition-colors font-sans"
      id="contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Channels & Information */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex items-center space-x-3">
            <span className="w-6 h-[2px] bg-[#1764E8]"></span>
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#1764E8]">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-serif text-[#141310] dark:text-white tracking-tight leading-[1.15]">
            Let's create something
            <br />
            <span className="font-serif-italic font-normal text-[#1764E8] dark:text-[#4C91FF]">
              impactful
            </span>{' '}
            together.
          </h2>

          <p className="text-base text-[#58554F] dark:text-[#94A3B8] max-w-md leading-relaxed">
            Available for research internships, data science projects, and cybersecurity opportunities.
            Send a direct message below, or contact me through my verified email and phone.
          </p>

          {/* Direct Contact Cards */}
          <div className="pt-2 space-y-3.5 max-w-md">
            {/* Email Box */}
            <div className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#7C7A73] dark:text-[#8E9BB0] flex items-center space-x-1.5 font-medium">
                  <Mail className="w-3.5 h-3.5 text-[#1764E8]" />
                  <span>Personal Inbox</span>
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>Replies within 24h</span>
                </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <a
                  className="text-lg sm:text-xl font-serif font-medium text-[#1C1B18] dark:text-white hover:text-[#1764E8] dark:hover:text-[#4C91FF] transition-colors inline-block underline decoration-1 underline-offset-4"
                  href="mailto:nk765435@gmail.com"
                >
                  nk765435@gmail.com
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg border border-[#DEDCD4] dark:border-[#22324A] text-[#7C7A73] dark:text-[#8E9BB0] hover:text-[#1764E8] dark:hover:text-white hover:border-[#1764E8] transition-colors cursor-pointer"
                  title="Copy email address"
                  type="button"
                >
                  {copiedEmail ? (
                    <CheckCheck className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] shadow-2xs">
                <div className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] flex items-center space-x-1.5 mb-1">
                  <Phone className="w-3 h-3 text-[#1764E8]" />
                  <span>Call / WhatsApp</span>
                </div>
                <a
                  href="tel:+919570170283"
                  className="text-sm font-semibold font-mono text-[#141310] dark:text-white hover:text-[#1764E8] transition-colors"
                >
                  +91 9570170283
                </a>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] shadow-2xs">
                <div className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] flex items-center space-x-1.5 mb-1">
                  <MapPin className="w-3 h-3 text-[#1764E8]" />
                  <span>Location</span>
                </div>
                <span className="text-sm font-medium text-[#141310] dark:text-white">
                  Aligarh, UP, India
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form with Real-Time Validation */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-6 bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-2xl p-7 sm:p-8 shadow-xs"
        >
          <div className="mb-6 pb-4 border-b border-[#E8E5DD] dark:border-[#1E2C42] flex items-center justify-between">
            <div>
              <h3 className="text-xl font-serif font-medium text-[#141310] dark:text-white">
                Send a Message
              </h3>
              <p className="text-xs text-[#7C7A73] dark:text-[#8E9BB0] mt-0.5">
                Delivered straight to Nitish's inbox via EmailJS
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#EBF2FE] dark:bg-[#192841] flex items-center justify-center text-[#1764E8] dark:text-blue-300">
              <Send className="w-4 h-4" />
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmitForm} noValidate>
            {notification && (
              <div
                className={`p-3.5 rounded-xl text-xs flex items-start space-x-2.5 transition-all ${
                  notification.type === 'success'
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200 border border-red-200 dark:border-red-800'
                }`}
              >
                {notification.type === 'success' ? (
                  <Check className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
                )}
                <span className="leading-relaxed font-medium">{notification.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    className="block text-xs font-semibold uppercase tracking-wider text-[#7C7A73] dark:text-[#8E9BB0]"
                    htmlFor="contact-name"
                  >
                    Your Name *
                  </label>
                  {touched.name && !nameError && (
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center space-x-0.5 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Valid</span>
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    ref={nameInputRef}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm text-[#1C1B18] dark:text-white placeholder-[#9A9890] dark:placeholder-[#64748B] focus:outline-none focus:ring-1 transition-all ${getInputStatusClass(
                      !!nameError,
                      touched.name
                    )}`}
                    id="contact-name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!touched.name) setTouched((prev) => ({ ...prev, name: true }));
                    }}
                    onBlur={() => handleBlur('name')}
                    placeholder="e.g. Alex Johnson"
                    type="text"
                    disabled={isSending}
                    aria-invalid={touched.name && !!nameError}
                    aria-describedby={touched.name && nameError ? 'name-error' : undefined}
                  />
                </div>
                {touched.name && nameError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="name-error"
                    className="text-[11px] text-red-600 dark:text-red-400 mt-1 flex items-center space-x-1"
                  >
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{nameError}</span>
                  </motion.p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    className="block text-xs font-semibold uppercase tracking-wider text-[#7C7A73] dark:text-[#8E9BB0]"
                    htmlFor="contact-email"
                  >
                    Your Email *
                  </label>
                  {touched.email && !emailError && (
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center space-x-0.5 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Valid</span>
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    ref={emailInputRef}
                    className={`w-full border rounded-xl px-4 py-2.5 text-sm text-[#1C1B18] dark:text-white placeholder-[#9A9890] dark:placeholder-[#64748B] focus:outline-none focus:ring-1 transition-all ${getInputStatusClass(
                      !!emailError,
                      touched.email
                    )}`}
                    id="contact-email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (!touched.email) setTouched((prev) => ({ ...prev, email: true }));
                    }}
                    onBlur={() => handleBlur('email')}
                    placeholder="alex@example.com"
                    type="email"
                    disabled={isSending}
                    aria-invalid={touched.email && !!emailError}
                    aria-describedby={touched.email && emailError ? 'email-error' : undefined}
                  />
                </div>
                {touched.email && emailError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="email-error"
                    className="text-[11px] text-red-600 dark:text-red-400 mt-1 flex items-center space-x-1"
                  >
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{emailError}</span>
                  </motion.p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div>
              <label
                className="block text-xs font-semibold uppercase tracking-wider text-[#7C7A73] dark:text-[#8E9BB0] mb-1.5"
                htmlFor="contact-subject"
              >
                Subject <span className="text-[10px] text-[#9A9890] font-normal">(Optional)</span>
              </label>
              <input
                className="w-full bg-[#F6F3EB] dark:bg-[#0B1320] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl px-4 py-2.5 text-sm text-[#1C1B18] dark:text-white placeholder-[#9A9890] dark:placeholder-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#1764E8] focus:border-[#1764E8] transition-colors"
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity / Project collaboration"
                type="text"
                disabled={isSending}
              />
            </div>

            {/* Message Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  className="block text-xs font-semibold uppercase tracking-wider text-[#7C7A73] dark:text-[#8E9BB0]"
                  htmlFor="contact-message"
                >
                  Message *
                </label>
                <span
                  className={`text-[10px] font-mono transition-colors ${
                    message.trim().length >= 10
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                      : touched.message
                      ? 'text-red-500 dark:text-red-400'
                      : 'text-[#9A9890] dark:text-[#64748B]'
                  }`}
                >
                  {message.trim().length}/10 min chars
                </span>
              </div>
              <textarea
                ref={messageInputRef}
                className={`w-full border rounded-xl px-4 py-2.5 text-sm text-[#1C1B18] dark:text-white placeholder-[#9A9890] dark:placeholder-[#64748B] focus:outline-none focus:ring-1 transition-all resize-y ${getInputStatusClass(
                  !!messageError,
                  touched.message
                )}`}
                id="contact-message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (!touched.message) setTouched((prev) => ({ ...prev, message: true }));
                }}
                onBlur={() => handleBlur('message')}
                placeholder="Tell me about your project, timeline, or opportunity (min 10 characters)..."
                rows={4}
                disabled={isSending}
                aria-invalid={touched.message && !!messageError}
                aria-describedby={touched.message && messageError ? 'message-error' : undefined}
              />
              {touched.message && messageError && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="message-error"
                  className="text-[11px] text-red-600 dark:text-red-400 mt-1 flex items-center space-x-1"
                >
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{messageError}</span>
                </motion.p>
              )}
            </div>

            {/* Submit Button */}
            <button
              className="w-full py-3.5 bg-[#1764E8] hover:bg-[#0F4FC0] disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-all shadow-sm hover:shadow-md flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.99]"
              type="submit"
              disabled={isSending}
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Delivering via EmailJS...</span>
                </>
              ) : (
                <>
                  <span>Send Message via EmailJS</span>
                  <span className="text-xs transition-transform group-hover:translate-x-0.5">↗</span>
                </>
              )}
            </button>

            {/* Helpful Helper Note */}
            <p className="text-[11px] text-center text-[#7C7A73] dark:text-[#8E9BB0] pt-1">
              Your inquiry is encrypted in transit and routed directly to Nitish's inbox.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
