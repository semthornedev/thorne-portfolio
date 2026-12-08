import { useState, type ChangeEvent, type FormEvent } from 'react'
import { contact, profile } from '../../../data/portfolio'
import { trackPointer } from '../../../utils/spotlight'
import { Button } from '../../ui/Button'
import { Icon } from '../../ui/Icon'
import styles from './ContactForm.module.css'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

const EMPTY_FORM: FormValues = { name: '', email: '', subject: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FIELD_ORDER: (keyof FormValues)[] = ['name', 'email', 'subject', 'message']

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.'
  return errors
}

const STATUS_MESSAGES: Record<Exclude<Status, 'idle' | 'sending'>, string> = {
  sent: 'Thanks! Your message has been sent. I will get back to you soon.',
  mailto: `Your email app should open with the message ready to send. If it doesn't, write to ${profile.email}.`,
  error: `Something went wrong while sending. Please try again or email ${profile.email} directly.`,
}

interface FieldProps {
  name: keyof FormValues
  label: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  error?: string
  required?: boolean
  multiline?: boolean
  type?: 'text' | 'email'
  autoComplete?: string
}

function Field({ name, label, value, onChange, error, required, multiline, type = 'text', autoComplete }: FieldProps) {
  const id = `contact-${name}`
  const errorId = `${id}-error`
  const sharedProps = {
    id,
    name,
    value,
    onChange,
    required,
    autoComplete,
    className: styles.input,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={styles.field} data-invalid={Boolean(error)}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required ? (
          <span className={styles.required} aria-hidden="true">
            *
          </span>
        ) : (
          <span className={styles.optional}>(optional)</span>
        )}
      </label>
      {multiline ? <textarea rows={5} {...sharedProps} /> : <input type={type} {...sharedProps} />}
      {error && (
        <p id={errorId} className={styles.error}>
          <Icon name="close" size={14} />
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Contact form UI. Posts JSON to `contact.formEndpoint` when one is configured,
 * otherwise opens the visitor's email app with the message pre-filled.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [event.target.name]: event.target.value }
    setValues(next)
    // After the first submit attempt, errors update live as the visitor fixes them.
    if (attempted) setErrors(validate(next))
    if (status !== 'sending') setStatus('idle')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    // Hidden "company" field: real visitors leave it empty, simple spam bots fill it in.
    const honeypot = form.elements.namedItem('company') as HTMLInputElement | null
    if (honeypot?.value) return

    const found = validate(values)
    setErrors(found)
    setAttempted(true)

    const firstInvalid = FIELD_ORDER.find((field) => found[field])
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    if (!contact.formEndpoint) {
      const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`
      const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      setStatus('sent')
      setValues(EMPTY_FORM)
      setAttempted(false)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onPointerMove={trackPointer} noValidate aria-labelledby="contact-form-title">
      <div className={styles.head}>
        <p className={styles.kicker}>
          <Icon name="terminal" size={14} />
          new_message
        </p>
        <h3 id="contact-form-title" className={styles.title}>
          Send a message
        </h3>
      </div>

      <div className={styles.row}>
        <Field
          name="name"
          label="Name"
          autoComplete="name"
          required
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
      </div>
      <Field name="subject" label="Subject" value={values.subject} onChange={handleChange} error={errors.subject} />
      <Field
        name="message"
        label="Message"
        multiline
        required
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.footer}>
        <Button type="submit" icon="send" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
        {!contact.formEndpoint && <p className={styles.note}>Opens your email app with the message pre-filled.</p>}
      </div>

      <p className={styles.status} role="status" data-status={status}>
        {status !== 'idle' && status !== 'sending' && (
          <>
            <Icon name={status === 'error' ? 'close' : 'check'} size={16} />
            {STATUS_MESSAGES[status]}
          </>
        )}
      </p>
    </form>
  )
}
