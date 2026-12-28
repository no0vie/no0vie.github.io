import type { Locale } from '../content';
import { profile } from '../content';

export const approvedContactEmail = profile.contacts.email;

export const contactEmailTemplates = {
  ru: {
    subject: 'Предложение о сотрудничестве',
    body: 'Евгений, добрый день!\n\nОзнакомился с вашим резюме и хотел бы обсудить возможность сотрудничества.\n\nКомпания:\n\nПозиция:\n\nФормат работы:\n\nЗарплатная вилка:\n\nДополнительная информация:',
  },
  en: {
    subject: 'Career opportunity',
    body: "Hi Eugene,\n\nI've reviewed your resume and would like to discuss a potential opportunity.\n\nCompany:\n\nPosition:\n\nWork arrangement:\n\nSalary range:\n\nAdditional information:",
  },
} as const satisfies Record<Locale, { subject: string; body: string }>;

type ContactChannel = 'email' | 'telegram' | 'whatsapp' | 'github';

export interface ContactLink {
  label: string;
  href: string;
  channel: ContactChannel;
  printValue?: string;
}

export function buildMailtoUrl(locale: Locale): string {
  const template = contactEmailTemplates[locale];
  return `mailto:${approvedContactEmail}?subject=${encodeURIComponent(template.subject)}&body=${encodeURIComponent(template.body)}`;
}

export function buildContactLinks(locale: Locale): ContactLink[] {
  return [
    {
      label: 'Email',
      href: buildMailtoUrl(locale),
      channel: 'email',
      printValue: approvedContactEmail,
    },
    { label: 'Telegram', href: profile.contacts.telegram, channel: 'telegram' },
    { label: 'WhatsApp', href: profile.contacts.whatsapp, channel: 'whatsapp' },
    { label: 'GitHub', href: profile.github, channel: 'github' },
  ];
}
