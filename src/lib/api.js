// Set VITE_API_URL in .env to point at a different backend.
const API_URL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? 'http://localhost:5000' : 'https://portfolio-backend-vgi8.onrender.com');

// Maps backend validation messages back onto the field they belong to.
const FIELD_MESSAGES = [
  [/^name\b/i, 'name'],
  [/email/i, 'email'],
  [/^message\b/i, 'message'],
];

export class ContactError extends Error {
  constructor(message, { field, status } = {}) {
    super(message);
    this.name = 'ContactError';
    this.field = field;
    this.status = status;
  }
}

/** Resolves to { message, confirmationSent } on success; throws ContactError otherwise. */
export async function sendContactMessage({ name, email, message }, { timeout = 60_000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const text = data.message || 'Something went wrong.';
      const field = response.status === 400 ? FIELD_MESSAGES.find(([pattern]) => pattern.test(text))?.[1] : undefined;
      throw new ContactError(text, { field, status: response.status });
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}
