import { InquiryErrors, InquiryValues } from '../types/inquiry';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isUrl(value: string) {
  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`);
    return url.hostname.includes('.');
  } catch {
    return false;
  }
}

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const e: InquiryErrors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';else
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email, e.g. name@company.com.';
  if (!v.projectType) e.projectType = 'Choose a project type.';
  if (!v.services.length) e.services = 'Select at least one service.';
  if (v.description.trim().length < 20) e.description = 'Tell us a little more — at least 20 characters.';
  if (!v.budget) e.budget = 'Select an approximate budget.';
  if (!v.timeline) e.timeline = 'Select a timeline.';
  if (v.references.trim()) {
    const bad = v.references.split(/[\s,]+/).filter(Boolean).find((u) => !isUrl(u));
    if (bad) e.references = `“${bad}” doesn’t look like a valid link.`;
  }
  if (!v.consent) e.consent = 'Please accept the privacy policy to continue.';
  return e;
}