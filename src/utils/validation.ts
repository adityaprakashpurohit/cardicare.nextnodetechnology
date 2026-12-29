export interface AppointmentInput {
  patientName: string;
  email: string;
  phone: string;
  preferredDate: string;
  department: string;
  message: string;
}

export interface AppointmentRecord extends AppointmentInput {
  id: string;
  submittedAt: string;
  status: 'Confirmed Pending Review';
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AppointmentInput, string>>;
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function validateAppointmentForm(
  input: AppointmentInput,
  todayIso?: string
): ValidationResult {
  const errors: Partial<Record<keyof AppointmentInput, string>> = {};
  const name = input.patientName.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const date = input.preferredDate.trim();
  const dept = input.department.trim();

  if (name.length < 2) {
    errors.patientName = 'Please enter the patient’s full name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter an email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (!phone) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid phone number with 7 to 15 digits.';
  }

  if (!date) {
    errors.preferredDate = 'Please select a preferred appointment date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.preferredDate = 'Please use a valid date format (YYYY-MM-DD).';
  } else {
    const reference = todayIso ?? new Date().toISOString().slice(0, 10);
    if (date < reference) {
      errors.preferredDate = 'Please choose today or a future date.';
    }
  }

  if (!dept) {
    errors.department = 'Please choose a department.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!isValidEmail(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function filterArticlesByCategory<T extends { category: string }>(
  articles: readonly T[],
  category: string
): T[] {
  if (!category || category === 'All') {
    return [...articles];
  }
  return articles.filter((article) => article.category === category);
}

export function wrapCarouselIndex(current: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((current + delta) % total + total) % total;
}

export function isClinicOpenAt(dayOfWeek: number, hour24: number): { open: boolean; label: string } {
  // 0 = Sunday, 1-4 = Mon-Thu (8-20), 5 = Fri (8-18), 6 = Sat (9-17)
  if (dayOfWeek >= 1 && dayOfWeek <= 4) {
    const open = hour24 >= 8 && hour24 < 20;
    return { open, label: open ? 'Open Now · Closes 8:00 PM' : 'After Hours · 24/7 Emergency Line Active' };
  }
  if (dayOfWeek === 5) {
    const open = hour24 >= 8 && hour24 < 18;
    return { open, label: open ? 'Open Now · Closes 6:00 PM' : 'After Hours · 24/7 Emergency Line Active' };
  }
  if (dayOfWeek === 6) {
    const open = hour24 >= 9 && hour24 < 17;
    return { open, label: open ? 'Open Now · Closes 5:00 PM' : 'After Hours · 24/7 Emergency Line Active' };
  }
  return { open: false, label: 'Emergency Care Only Today (24/7)' };
}
