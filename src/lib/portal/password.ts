import crypto from "crypto";

const scrypt = (pw: string, salt: Buffer): Promise<Buffer> =>
  new Promise((res, rej) => crypto.scrypt(pw, salt, 64, { N: 16384, r: 8, p: 1 }, (e, k) => (e ? rej(e) : res(k))));

export async function hashPassword(pw: string): Promise<string> {
  const salt = crypto.randomBytes(16);
  return `s1$${salt.toString("hex")}$${(await scrypt(pw, salt)).toString("hex")}`;
}

export async function verifyPassword(pw: string, stored: string): Promise<boolean> {
  const [v, salt, hash] = stored.split("$");
  if (v !== "s1" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = await scrypt(pw, Buffer.from(salt, "hex"));
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

/** Readable one-time password (no look-alike characters) that satisfies the password policy. */
export function generatePassword(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const pick = () => alphabet[crypto.randomInt(alphabet.length)];
  return `${Array.from({ length: 8 }, pick).join("")}-${crypto.randomInt(10, 99)}`;
}

export const PASSWORD_RULE = "At least 8 characters, including a letter and a number.";
export const passwordOk = (p: string) => p.length >= 8 && p.length <= 128 && /[A-Za-z]/.test(p) && /\d/.test(p);
