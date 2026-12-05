import { CONTACT_EMAIL } from '../data/navigationData';

const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_RESUME_EXT = /\.(pdf|doc|docx)$/i;
const ALLOWED_RESUME_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export const INPUT_LIMITS = {
  fullName: 120,
  email: MAX_EMAIL_LENGTH,
  company: 150,
  overview: 2000,
  portfolioUrl: 500,
  coverNote: 2000,
};

/**
 * Strips CR/LF control characters and truncates single-line values prior to
 * constructing mailto: links so newlines cannot inject extra mailto headers.
 */
function sanitizeSingleLine(value, maxLen = 150) {
  return String(value || '')
    .replace(/[\r\n\u0000-\u001f]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Normalizes multi-line text safely while removing null/control bytes.
 */
function sanitizeMultilineText(value, maxLen = 2000) {
  return String(value || '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]+/g, '')
    .trim()
    .slice(0, maxLen);
}

export function validateEmail(email) {
  const normalized = String(email || '').trim();
  return normalized.length <= MAX_EMAIL_LENGTH && EMAIL_REGEX.test(normalized);
}

export function validateOptionalUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return true;
  if (trimmed.length > INPUT_LIMITS.portfolioUrl) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateContactForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const company = String(values.company || '').trim();
  const overview = String(values.overview || '').trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length > INPUT_LIMITS.fullName) {
    errors.fullName = `Full name must be ${INPUT_LIMITS.fullName} characters or fewer.`;
  }

  if (!email) {
    errors.email = 'Please enter your work email address.';
  } else if (!validateEmail(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (company.length > INPUT_LIMITS.company) {
    errors.company = `Company name must be ${INPUT_LIMITS.company} characters or fewer.`;
  }

  if (overview.length > INPUT_LIMITS.overview) {
    errors.overview = `Project overview must be ${INPUT_LIMITS.overview} characters or fewer.`;
  }

  return errors;
}

/**
 * Client-side resume validation provides immediate UX feedback only.
 * Authoritative file verification (magic-byte inspection, re-encoding,
 * isolated storage, and malware scanning) MUST be enforced on a backend server.
 */
export function validateApplicationForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const coverNote = String(values.coverNote || '').trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length > INPUT_LIMITS.fullName) {
    errors.fullName = `Full name must be ${INPUT_LIMITS.fullName} characters or fewer.`;
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!validateEmail(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }

  if (values.portfolioUrl && !validateOptionalUrl(values.portfolioUrl)) {
    errors.portfolioUrl = 'Please enter a valid URL starting with https:// or http://.';
  }

  if (!values.resumeFile) {
    errors.resumeFile = 'Please attach your resume (PDF, DOC, or DOCX, max 10 MB).';
  } else if (!ALLOWED_RESUME_EXT.test(values.resumeFile.name)) {
    errors.resumeFile = 'Unsupported file format. Please upload a PDF, DOC, or DOCX file.';
  } else if (values.resumeFile.type && !ALLOWED_RESUME_MIME_TYPES.has(values.resumeFile.type)) {
    errors.resumeFile = 'Invalid document MIME type. Please upload a valid PDF, DOC, or DOCX file.';
  } else if (values.resumeFile.size <= 0) {
    errors.resumeFile = 'Selected file is empty. Please attach a valid resume document.';
  } else if (values.resumeFile.size > MAX_RESUME_BYTES) {
    errors.resumeFile = 'File size exceeds 10 MB. Please attach a smaller file.';
  }

  if (coverNote.length > INPUT_LIMITS.coverNote) {
    errors.coverNote = `Technical summary must be ${INPUT_LIMITS.coverNote} characters or fewer.`;
  }

  return errors;
}

export function buildContactMailto(values) {
  const service = sanitizeSingleLine(values.service, 100);
  const engagementType = sanitizeSingleLine(values.engagementType, 100);
  const subject = encodeURIComponent(`Project Enquiry: ${service} (${engagementType})`);
  const body = encodeURIComponent(
    [
      `Full Name: ${sanitizeSingleLine(values.fullName, INPUT_LIMITS.fullName)}`,
      `Work Email: ${sanitizeSingleLine(values.email, INPUT_LIMITS.email)}`,
      `Company: ${sanitizeSingleLine(values.company, INPUT_LIMITS.company) || 'Not specified'}`,
      `Service Interest: ${service}`,
      `Engagement Type: ${engagementType}`,
      `Preferred Consultation Date: ${sanitizeSingleLine(values.preferredDate, 40) || 'Flexible'}`,
      '',
      'Project Overview & Objectives:',
      sanitizeMultilineText(values.overview, INPUT_LIMITS.overview) || 'Not specified',
    ].join('\n')
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function buildApplicationMailto(values, role) {
  const safeReq = sanitizeSingleLine(role?.req, 40);
  const safeTitle = sanitizeSingleLine(role?.title, 120);
  const safeFileName = values.resumeFile
    ? sanitizeSingleLine(values.resumeFile.name, 160)
    : 'Please attach resume';

  const subject = encodeURIComponent(`Application - ${safeReq} - ${safeTitle}`);
  const body = encodeURIComponent(
    [
      `Position: ${safeTitle} (${safeReq})`,
      `Full Name: ${sanitizeSingleLine(values.fullName, INPUT_LIMITS.fullName)}`,
      `Email: ${sanitizeSingleLine(values.email, INPUT_LIMITS.email)}`,
      `Experience: ${sanitizeSingleLine(values.experienceYears, 40)}`,
      `Notice Period: ${sanitizeSingleLine(values.noticePeriod, 40)}`,
      `LinkedIn / GitHub: ${sanitizeSingleLine(values.portfolioUrl, INPUT_LIMITS.portfolioUrl) || 'Not provided'}`,
      `Selected Resume File: ${safeFileName}`,
      '',
      'Technical Summary:',
      sanitizeMultilineText(values.coverNote, INPUT_LIMITS.coverNote) || 'Not provided',
    ].join('\n')
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
