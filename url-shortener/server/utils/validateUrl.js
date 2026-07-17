const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);

export const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return ALLOWED_PROTOCOLS.has(parsed.protocol) && Boolean(parsed.hostname);
  } catch {
    return false;
  }
};
