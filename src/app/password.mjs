export const CHARSET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

// Rejection sampling prevents modulo bias. Fail closed if Web Crypto is absent.
export function generatePassword(length = 20, rng = globalThis.crypto) {
  if (!Number.isInteger(length) || length < 15 || length > 128) {
    throw new RangeError("Length must be an integer from 15 to 128");
  }
  if (typeof rng?.getRandomValues !== "function") {
    throw new Error("Secure random generation is unavailable");
  }
  const limit = 256 - (256 % CHARSET.length);
  const bytes = new Uint8Array(32);
  let result = "";
  while (result.length < length) {
    rng.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte < limit) result += CHARSET[byte % CHARSET.length];
      if (result.length === length) break;
    }
  }
  return result;
}
