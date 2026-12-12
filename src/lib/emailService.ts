/**
 * emailService.ts - EmailJS Dispatcher & Resilient Contact Service
 * Direct email delivery to Nitish Kumar (nk765435@gmail.com) via EmailJS
 * Configured with active credentials:
 * - Service ID: service_odx1ups
 * - Template ID: template_vqgq8wb
 * - Public Key: fnWseakJ6gn9yDMwf
 */

import emailjs from '@emailjs/browser';

export interface SendEmailPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface SendEmailResult {
  success: boolean;
  message: string;
  usedFallback?: boolean;
}

const RECIPIENT_EMAIL = 'nk765435@gmail.com';

// Active EmailJS credentials provided by user
const DEFAULT_SERVICE_ID = 'service_odx1ups';
const DEFAULT_TEMPLATE_ID = 'template_vqgq8wb';
const DEFAULT_PUBLIC_KEY = 'fnWseakJ6gn9yDMwf';

export async function sendContactEmail(payload: SendEmailPayload): Promise<SendEmailResult> {
  const { name, email, subject, message } = payload;

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || DEFAULT_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || DEFAULT_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || DEFAULT_PUBLIC_KEY;

  const formattedSubject = subject?.trim() || `Portfolio Inquiry from ${name}`;

  // Comprehensive template params covering standard EmailJS template variable names
  const templateParams = {
    name: name,
    from_name: name,
    email: email,
    from_email: email,
    reply_to: email,
    to_name: 'Nitish Kumar',
    to_email: RECIPIENT_EMAIL,
    subject: formattedSubject,
    message: message,
    sent_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };

  // 1. Direct EmailJS submission using configured credentials
  if (serviceId && templateId && publicKey) {
    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      console.log('EmailJS delivery success:', response.status, response.text);

      // Also log dispatch to server route for receipt tracking
      fetch('/api/contact-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject: formattedSubject, message }),
      }).catch(() => {});

      return {
        success: true,
        message: 'Your message has been delivered directly to Nitish Kumar via EmailJS! He will get back to you shortly.',
      };
    } catch (err: any) {
      console.warn('EmailJS service encountered an issue, attempting resilient delivery:', err);
    }
  }

  // 2. Resilient fallback: Server contact dispatch
  try {
    const res = await fetch('/api/contact-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        subject: formattedSubject,
        message,
        recipient: RECIPIENT_EMAIL,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Server dispatch failed');
    }

    return {
      success: true,
      message: 'Thank you! Your message has been received. Nitish will respond to your email shortly.',
      usedFallback: true,
    };
  } catch (backendErr: any) {
    console.error('Contact dispatch error:', backendErr);
    // If offline or network error, open mailto directly
    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(`Hi Nitish,\n\nName: ${name}\nEmail: ${email}\n\n${message}`)}`;

    try {
      window.location.href = mailtoUrl;
    } catch (e) {
      // Safe fallback
    }

    return {
      success: true,
      message: 'Direct mail link generated to send your inquiry directly to nk765435@gmail.com.',
      usedFallback: true,
    };
  }
}
