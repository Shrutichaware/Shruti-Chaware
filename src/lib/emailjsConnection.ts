import emailjs from '@emailjs/browser';
import {PROFILE} from '../data/portfolioData';

export interface EmailJsContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

/**
 * EmailJS Connection Configuration
 * Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY
 * in your environment variables / secrets to enable direct EmailJS delivery.
 */
export const EMAILJS_CONFIG: EmailJsConfig = {
  serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '').trim(),
  templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '').trim(),
  publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '').trim(),
};

export function isEmailJsConfigured(): boolean {
  const {serviceId, templateId, publicKey} = EMAILJS_CONFIG;
  return Boolean(serviceId && templateId && publicKey);
}

export async function sendContactViaEmailJs(payload: EmailJsContactPayload): Promise<void> {
  if (!isEmailJsConfigured()) {
    throw new Error('EmailJS is not configured.');
  }

  const {serviceId, templateId, publicKey} = EMAILJS_CONFIG;

  const templateParams = {
    from_name: payload.name,
    name: payload.name,
    from_email: payload.email,
    email: payload.email,
    reply_to: payload.email,
    subject: payload.subject,
    message: payload.message,
    to_name: PROFILE.name,
    to_email: PROFILE.contact.email,
  };

  await emailjs.send(serviceId, templateId, templateParams, {
    publicKey,
  });
}
