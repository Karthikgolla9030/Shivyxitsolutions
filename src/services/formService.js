import { CONTACT_EMAIL } from '../data/navigationData';

const REQUEST_TIMEOUT_MS = 15000;

/**
 * Validates optional frontend API endpoints: allows only same-origin relative
 * paths (starting with `/` and not `//`) or strict HTTPS URLs.
 */
function resolveSafeEndpoint(rawEndpoint) {
  const value = String(rawEndpoint || '').trim();
  if (!value) return null;

  if (value.startsWith('/') && !value.startsWith('//')) {
    return value;
  }

  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

async function postWithTimeout(endpoint, options) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(endpoint, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timerId);
  }
}

/**
 * Submits a contact/consultation request to the configured HTTPS/relative API
 * endpoint, or returns a validated `prepared` state for direct mailto fallback
 * when no backend endpoint is configured.
 */
export async function submitContactEnquiry(payload) {
  const endpoint = resolveSafeEndpoint(import.meta.env.VITE_CONTACT_API_ENDPOINT);
  if (endpoint) {
    const response = await postWithTimeout(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(
        `Submission failed (${response.status}). Please email ${CONTACT_EMAIL} directly.`
      );
    }
    return { delivered: true, mode: 'api' };
  }

  await new Promise((resolve) => setTimeout(resolve, 250));
  return { delivered: false, mode: 'prepared' };
}

/**
 * Submits a candidate role application (including resume file) to the configured
 * HTTPS/relative API endpoint, or returns a validated `prepared` state when no
 * backend exists.
 */
export async function submitRoleApplication(payload) {
  const endpoint = resolveSafeEndpoint(import.meta.env.VITE_CAREERS_API_ENDPOINT);
  if (endpoint) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });
    const response = await postWithTimeout(endpoint, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      throw new Error(
        `Submission failed (${response.status}). Please email ${CONTACT_EMAIL} directly.`
      );
    }
    return { delivered: true, mode: 'api' };
  }

  await new Promise((resolve) => setTimeout(resolve, 250));
  return { delivered: false, mode: 'prepared' };
}
