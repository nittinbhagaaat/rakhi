import crypto from 'crypto';

export function generateSlug(creatorName: string, recipientName: string): string {
  const cleanCreator = creatorName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const cleanRecipient = recipientName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const prefix = `${cleanCreator}-to-${cleanRecipient}`;
  const randomSuffix = crypto.randomBytes(4).toString('hex'); // 8 characters of hex

  return `${prefix}-${randomSuffix}`;
}
