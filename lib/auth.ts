import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const DASHBOARD_USERNAME = "naman";
const DASHBOARD_PASSWORD = "nikki@9220";

const SESSION_COOKIE = "dental_demo_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12;

const AUTH_SECRET =
  process.env.AUTH_SECRET ??
  "1afd65814dbdd0caec9e993c2c845b895d8df6cc27aa684f44968d2442404589";

function hash(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(hash(a), hash(b));
}

function sign(value: string): string {
  return createHmac("sha256", AUTH_SECRET).update(value).digest("hex");
}

export function verifyCredentials(username: string, password: string): boolean {
  const usernameMatches = safeEqual(username.trim(), DASHBOARD_USERNAME);
  const passwordMatches = safeEqual(password, DASHBOARD_PASSWORD);

  return usernameMatches && passwordMatches;
}

function createSessionToken(): string {
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;

  return `${expiresAt}.${sign(String(expiresAt))}`;
}

function isValidSessionToken(token: string | undefined): boolean {
  if (!token) return false;

  const [expiresAt, signature] = token.split(".");

  if (!expiresAt || !signature) return false;

  const expires = Number(expiresAt);

  if (!Number.isSafeInteger(expires) || expires <= Date.now()) return false;

  return safeEqual(signature, sign(expiresAt));
}

export async function createSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(SESSION_COOKIE);
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();

  return isValidSessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}
