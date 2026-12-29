import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterArticlesByCategory,
  isClinicOpenAt,
  isValidEmail,
  isValidPhone,
  validateAppointmentForm,
  validateNewsletterEmail,
  wrapCarouselIndex,
} from './validation';

test('isValidEmail accepts standard emails and rejects malformed ones', () => {
  assert.equal(isValidEmail('patient@cardiocare.com'), true);
  assert.equal(isValidEmail('  name.last+tag@domain.org  '), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('missing@domain'), false);
  assert.equal(isValidEmail('@example.com'), false);
});

test('isValidPhone checks digit count between 7 and 15', () => {
  assert.equal(isValidPhone('+1 (800) 227-3461'), true);
  assert.equal(isValidPhone('555-0199'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc'), false);
});

test('validateAppointmentForm flags missing required fields and past dates', () => {
  const empty = validateAppointmentForm(
    {
      patientName: '',
      email: '',
      phone: '',
      preferredDate: '',
      department: '',
      message: '',
    },
    '2026-12-28'
  );
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.patientName);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.phone);
  assert.ok(empty.errors.preferredDate);
  assert.ok(empty.errors.department);

  const past = validateAppointmentForm(
    {
      patientName: 'Elena Vance',
      email: 'elena@example.com',
      phone: '+1 212 555 0144',
      preferredDate: '2026-12-01',
      department: 'General Cardiology',
      message: 'Annual heart checkup',
    },
    '2026-12-28'
  );
  assert.equal(past.valid, false);
  assert.match(past.errors.preferredDate ?? '', /future/i);
});

test('validateAppointmentForm succeeds with valid future booking', () => {
  const result = validateAppointmentForm(
    {
      patientName: 'Marcus Reid',
      email: 'marcus.reid@example.com',
      phone: '(212) 555-0182',
      preferredDate: '2027-01-12',
      department: 'ECG & Diagnostics',
      message: 'Routine stress test',
    },
    '2026-12-28'
  );
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateNewsletterEmail validates empty, invalid, and valid emails', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('reader@domain.com').valid, true);
});

test('filterArticlesByCategory returns all or matching subset', () => {
  const sample = [
    { id: 1, category: 'Heart Health' },
    { id: 2, category: 'Preventive Care' },
    { id: 3, category: 'Healthy Living' },
  ];
  assert.equal(filterArticlesByCategory(sample, 'All').length, 3);
  assert.deepEqual(
    filterArticlesByCategory(sample, 'Preventive Care').map((a) => a.id),
    [2]
  );
});

test('wrapCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(wrapCarouselIndex(0, -1, 6), 5);
  assert.equal(wrapCarouselIndex(5, 1, 6), 0);
  assert.equal(wrapCarouselIndex(2, 1, 6), 3);
  assert.equal(wrapCarouselIndex(0, 1, 0), 0);
});

test('isClinicOpenAt matches CardioCare working schedule', () => {
  assert.equal(isClinicOpenAt(1, 10).open, true);
  assert.equal(isClinicOpenAt(1, 21).open, false);
  assert.equal(isClinicOpenAt(5, 17).open, true);
  assert.equal(isClinicOpenAt(5, 19).open, false);
  assert.equal(isClinicOpenAt(6, 12).open, true);
  assert.equal(isClinicOpenAt(0, 12).open, false);
});
