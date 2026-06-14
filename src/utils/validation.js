const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactForm({ name, email, subject, message, honeypot }) {
  const errors = {}

  if (honeypot) {
    return { success: false, errors: { form: 'Invalid submission.' } }
  }

  if (!name?.trim() || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!email?.trim() || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!subject?.trim() || subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  }

  if (!message?.trim() || message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return {
    success: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateNewsletter(email, honeypot) {
  if (honeypot) {
    return { success: false, error: 'Invalid submission.' }
  }

  if (!email?.trim() || !EMAIL_REGEX.test(email.trim())) {
    return { success: false, error: 'Please enter a valid email address.' }
  }

  return { success: true, error: null }
}
