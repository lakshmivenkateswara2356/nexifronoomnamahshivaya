const contactEmailAddress = 'nexiquill@gmail.com';

export function createContactMailto(subject: string, body: string) {
  return `mailto:${contactEmailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
