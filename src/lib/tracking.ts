import { randomInt } from "crypto";

// No 0/O/1/I/L to avoid confusion when read aloud or typed.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/** Random, non-sequential tracking number like SS-7KQ4M9X2TD (10 chars ≈ 49 bits). */
export function generateTrackingNumber(): string {
  let out = "";
  for (let i = 0; i < 10; i++) out += ALPHABET[randomInt(ALPHABET.length)];
  return `SS-${out}`;
}

export function normalizeTrackingNumber(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}

export const TRACKING_REGEX = /^SS-[2-9A-HJKMNP-Z]{10}$/;
