// wa.me requires digits only — no '+', no spaces, no dashes.
// Default is the Digital Works WhatsApp line: 0810 999 9754 in Nigerian format,
// which is 2348109999754 in international format (drop leading 0, prepend 234).
const DEFAULT_NUMBER = '2348109999754';

const sanitizeNumber = (number) => {
  if (!number) return DEFAULT_NUMBER;
  let digits = String(number).replace(/\D/g, '');
  if (digits.startsWith('0')) {
    digits = '234' + digits.slice(1);
  }
  return digits;
};

const getRecipient = (override) => {
  if (override) return sanitizeNumber(override);
  if (typeof process !== 'undefined' && process.env && process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
    return sanitizeNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
  }
  return DEFAULT_NUMBER;
};

const formatMessage = (data) => {
  let message = '*New Request from Digital Works Infrastructure*\n\n';
  Object.entries(data).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      const formattedKey = key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (str) => str.toUpperCase());
      message += `*${formattedKey}:* ${value}\n`;
    }
  });
  return message;
};

export const submitToWhatsApp = (formData, recipientNumber) => {
  const number = getRecipient(recipientNumber);
  const message = formatMessage(formData);
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${number}?text=${encodedMessage}`;
  if (typeof window !== 'undefined') {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }
  return whatsappUrl;
};

export const getWhatsAppLink = (text = '', recipientNumber) => {
  const number = getRecipient(recipientNumber);
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${number}?text=${encodedText}`;
};
