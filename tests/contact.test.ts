import { describe, expect, it } from 'vitest';
import { buildContactLinks, buildMailtoUrl, contactEmailTemplates } from '../src/app/contact';

describe('contact links and email templates', () => {
  it('builds the Russian mailto URL with encoded subject, body, and preserved line breaks', () => {
    const href = buildMailtoUrl('ru');

    expect(href.startsWith('mailto:eugene.malin765@gmail.com?')).toBe(true);
    expect(href.includes('+')).toBe(false);
    expect(decodeURIComponent(href)).toContain('Предложение о сотрудничестве');
    expect(decodeURIComponent(href)).toContain('Дополнительная информация:');
    expect(href.match(/%0A/g)?.length).toBe(12);
  });

  it('uses one email link with the approved recipient and English template', () => {
    const links = buildContactLinks('en');
    const emailLinks = links.filter((link) => link.channel === 'email');

    expect(emailLinks).toHaveLength(1);
    expect(emailLinks[0].href).toContain(encodeURIComponent(contactEmailTemplates.en.subject));
    expect(emailLinks[0].href).toContain('Career%20opportunity');
    expect(decodeURIComponent(emailLinks[0].href)).toContain("I've reviewed your resume");
  });

  it('normalizes external links without changing the approved special WhatsApp QR URL', () => {
    const links = buildContactLinks('ru');
    expect(links.map((link) => link.href)).toEqual([
      expect.stringMatching(/^mailto:/),
      'https://t.me/no_0vie',
      'https://wa.me/qr/XFZZQSNXJCSBL1',
      'https://github.com/no0vie',
    ]);
  });
});
