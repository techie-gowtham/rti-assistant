/**
 * API Utility Helper
 * Automatically handles communication with the Flask backend API.
 * If the backend is unreachable or not configured, it gracefully falls back
 * to local browser mockup data so the app stays fully functional in both
 * local development and hosted static phases.
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

let isBackendReachable = null;

async function checkBackend() {
  if (isBackendReachable !== null) return isBackendReachable;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500); // 1.5s timeout check

    const res = await fetch(`${API_BASE}/api/health`, {
      method: 'GET',
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    isBackendReachable = res.ok;
  } catch (e) {
    isBackendReachable = false;
  }
  return isBackendReachable;
}

function normalizeUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    address: u.address || '',
    phone: u.phone || '',
    joinedDate: u.joined_date || u.joinedDate || new Date().toISOString().split('T')[0]
  };
}

export async function apiLogin(email, password) {
  const isAvailable = await checkBackend();
  if (isAvailable) {
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        return {
          user: normalizeUser(data.user),
          token: data.token
        };
      }
    } catch (e) {
      console.warn("Backend auth failed, using fallback mock", e);
    }
  }
  return null; // Signals to use local storage handler
}

export async function apiSignup(name, email, password) {
  const isAvailable = await checkBackend();
  if (isAvailable) {
    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      if (res.ok) {
        const data = await res.json();
        return {
          user: normalizeUser(data.user),
          token: data.token
        };
      }
    } catch (e) {
      console.warn("Backend signup failed, using fallback mock", e);
    }
  }
  return null;
}

export async function apiGenerateDraft(formData) {
  const isAvailable = await checkBackend();
  if (isAvailable) {
    try {
      const res = await fetch(`${API_BASE}/api/drafts/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requirement: formData.requirement,
          public_authority: formData.publicAuthority,
          department: formData.department,
          time_period_from: formData.timePeriodFrom,
          time_period_to: formData.timePeriodTo,
          response_format: formData.responseFormat,
          applicant_name: formData.applicantName,
          applicant_address: formData.applicantAddress,
          applicant_email: formData.applicantEmail
        })
      });
      if (res.ok) {
        const data = await res.json();
        // Convert snake_case from python backend to camelCase for react frontend
        const d = data.draft;
        return {
          id: d.id,
          title: d.title,
          requirement: d.requirement,
          publicAuthority: d.public_authority,
          department: d.department,
          timePeriod: {
            from: d.time_period.from,
            to: d.time_period.to
          },
          responseFormat: d.response_format,
          applicantName: d.applicant_name,
          applicantAddress: d.applicant_address,
          applicantEmail: d.applicant_email,
          questions: d.questions,
          quality: d.quality
        };
      }
    } catch (e) {
      console.warn("Backend draft generation failed, using fallback mock", e);
    }
  }
  return null;
}
