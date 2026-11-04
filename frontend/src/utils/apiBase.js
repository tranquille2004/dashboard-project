// On client domains (served via the Cloudflare Worker) use same-origin /api so login cookies are first-party
const host = typeof window !== 'undefined' ? window.location.hostname : '';
const isPlatformHost = !host || host === 'localhost' || host.endsWith('emergent.host') || host.endsWith('emergentagent.com');
export const API_BASE = isPlatformHost ? `${process.env.REACT_APP_BACKEND_URL}/api` : '/api';
