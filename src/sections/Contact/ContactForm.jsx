import { useId, useRef, useState } from 'react';
import { CONTACT_FIELDS, MAX_LENGTH, MESSAGE_MIN, validateContact } from '../../lib/validation';
import { sendContactMessage } from '../../lib/api';
import { profile } from '../../data/profile';
import Icon from '../../components/Icon';
import styles from './Contact.module.css';

const EMPTY = { name: '', email: '', message: '' };
const SLOW_AFTER_MS = 4000;

/**
 * status: idle → sending → (slow) → success | error | limited
 * "slow" exists because the API sleeps on free hosting; a cold start can take
 * ~30s, and an honest message beats a spinner that looks broken.
 * "limited" is the backend's rate limit (HTTP 429).
 */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [sent, setSent] = useState({ to: '', confirmed: false });
  const fieldRefs = { name: useRef(null), email: useRef(null), message: useRef(null) };

  const errors = { ...validateContact(values), ...serverErrors };
  const visibleError = (field) => ((touched[field] || submitted) && errors[field]) || undefined;
  const busy = status === 'sending' || status === 'slow';

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (serverErrors[name]) {
      setServerErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error' || status === 'limited') setStatus('idle');
  };

  const onBlur = (event) => setTouched((t) => ({ ...t, [event.target.name]: true }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (busy) return;
    setSubmitted(true);

    const clientErrors = validateContact(values);
    const firstInvalid = CONTACT_FIELDS.find((f) => clientErrors[f]);
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    setStatus('sending');
    const slowTimer = setTimeout(() => setStatus((s) => (s === 'sending' ? 'slow' : s)), SLOW_AFTER_MS);
    try {
      const result = await sendContactMessage(values);
      setSent({ to: values.email.trim(), confirmed: result.confirmationSent !== false });
      setValues(EMPTY);
      setTouched({});
      setSubmitted(false);
      setStatus('success');
    } catch (error) {
      if (error.field) {
        setServerErrors({ [error.field]: error.message });
        setStatus('idle');
        fieldRefs[error.field].current?.focus();
      } else {
        setStatus(error.status === 429 ? 'limited' : 'error');
      }
    } finally {
      clearTimeout(slowTimer);
    }
  };

  if (status === 'success') {
    return (
      <div className={`${styles.formCard} ${styles.success}`} role="status">
        <span className={styles.successIcon} aria-hidden="true">
          <Icon name="check" strokeWidth={2.2} />
        </span>
        <h3 className={styles.successTitle}>Message sent!</h3>
        <p>
          Thanks for reaching out.{' '}
          {sent.confirmed ? (
            <>
              A confirmation is on its way to <strong>{sent.to}</strong>, and I’ll get back to you soon.
            </>
          ) : (
            'I’ll get back to you soon.'
          )}
        </p>
        <button type="button" className={styles.textButton} onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  const messageLength = values.message.trim().length;

  return (
    <form className={styles.formCard} onSubmit={onSubmit} noValidate aria-describedby="form-note">
      <p id="form-note" className={`mono ${styles.formNote}`}>
        Or drop a note here
      </p>

      <Field
        label="Your name"
        name="name"
        autoComplete="name"
        maxLength={MAX_LENGTH.name}
        value={values.name}
        onChange={onChange}
        onBlur={onBlur}
        error={visibleError('name')}
        inputRef={fieldRefs.name}
        readOnly={busy}
      />
      <Field
        label="Your email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        maxLength={MAX_LENGTH.email}
        value={values.email}
        onChange={onChange}
        onBlur={onBlur}
        error={visibleError('email')}
        inputRef={fieldRefs.email}
        readOnly={busy}
      />
      <Field
        as="textarea"
        label="What’s on your mind?"
        name="message"
        rows={5}
        value={values.message}
        onChange={onChange}
        onBlur={onBlur}
        error={visibleError('message')}
        inputRef={fieldRefs.message}
        readOnly={busy}
        hint={
          messageLength < MESSAGE_MIN ? (
            `${messageLength}/${MESSAGE_MIN} characters minimum`
          ) : messageLength > MAX_LENGTH.message * 0.9 ? (
            `${messageLength}/${MAX_LENGTH.message} characters`
          ) : (
            <>
              <Icon name="check" /> Looks good
            </>
          )
        }
      />

      <div className={styles.submitRow}>
        <button type="submit" className={styles.submit} aria-disabled={busy} data-busy={busy}>
          <span className={styles.submitLabel}>{busy ? 'Sending…' : 'Send message'}</span>
          <span className={styles.submitIcon} aria-hidden="true">
            {busy ? <span className={styles.spinner} /> : <Icon name="arrowRight" />}
          </span>
        </button>

        <div className={styles.statusArea} aria-live="polite">
          {status === 'slow' && (
            <p className={styles.slow}>
              Waking up the server. It naps on free hosting, so the first message can take up to 30 seconds.
            </p>
          )}
          {status === 'error' && (
            <p className={styles.formError} role="alert">
              Something went wrong on my end. Please email me directly at{' '}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
          {status === 'limited' && (
            <p className={styles.formError} role="alert">
              You’ve sent a few messages already, so the form is taking a short break. Try again in a little while, or
              email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function Field({ as: Tag = 'input', label, name, error, hint, inputRef, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`${styles.field} ${error ? styles.invalid : ''}`}>
      <Tag
        ref={inputRef}
        id={id}
        name={name}
        className={styles.input}
        placeholder=" "
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}
      </label>
      <div className={styles.fieldMeta}>
        {error && (
          <span id={errorId} className={styles.error}>
            {error}
          </span>
        )}
        {hint && (
          <span id={hintId} className={styles.hint}>
            {hint}
          </span>
        )}
      </div>
    </div>
  );
}
