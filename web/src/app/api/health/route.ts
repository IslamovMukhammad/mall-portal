import pkg from "../../../../package.json";

// GET /api/health — checked after every deploy. Static: no database call.
export function GET() {
  return Response.json({ status: "ok", version: pkg.version });
}
