export function getWebAuthnConfig(req: Request): { origin: string; rpID: string } {
  const configuredOrigin = process.env.WEBAUTHN_ORIGIN || process.env.NEXT_PUBLIC_SITE_URL;
  const url = new URL(configuredOrigin || req.url);
  const forwardedHost = req.headers.get("x-forwarded-host");
  const forwardedProto = req.headers.get("x-forwarded-proto");
  const host = forwardedHost || req.headers.get("host") || url.host;
  const protocol = forwardedProto || url.protocol.replace(":", "") || "http";
  const origin = configuredOrigin || `${protocol}://${host}`;
  const rpID = process.env.WEBAUTHN_RP_ID || new URL(origin).hostname;

  return { origin, rpID };
}
