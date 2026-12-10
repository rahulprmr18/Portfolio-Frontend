// Mirrors the backend rules in Portfolio-Backend/routes/contactRouter.js,
// so visitors get instant feedback instead of a round trip.

export const CONTACT_FIELDS = ['name', 'email', 'message'];
export const MESSAGE_MIN = 10;
export const MAX_LENGTH = { name: 80, email: 254, message: 5000 };

const NAME_PATTERN = /^[a-zA-Z\s]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact({ name, email, message }) {
  const errors = {};
  const n = name.trim();
  const e = email.trim();
  const m = message.trim();

  if (!n) errors.name = 'Please tell me your name.';
  else if (!NAME_PATTERN.test(n)) errors.name = 'Letters and spaces only, please.';
  else if (n.length > MAX_LENGTH.name) errors.name = `That’s a long name! ${MAX_LENGTH.name} characters max.`;

  if (!e) errors.email = 'I’ll need an email to reply to.';
  else if (e.length > MAX_LENGTH.email || !EMAIL_PATTERN.test(e)) errors.email = 'That email doesn’t look quite right.';

  if (!m) errors.message = 'Don’t forget the message!';
  else if (m.length < MESSAGE_MIN) errors.message = `A little more, please: at least ${MESSAGE_MIN} characters.`;
  else if (m.length > MAX_LENGTH.message) errors.message = `Please keep it under ${MAX_LENGTH.message} characters.`;

  return errors;
}
