/**
 * The admin session cookie. Only our server reads it, so page scripts may not (httpOnly):
 * a script injected into a page could otherwise steal the session.
 */
export const SESSION_COOKIE = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};
