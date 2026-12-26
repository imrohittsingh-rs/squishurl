export function getClientIp(reqHeaders: Headers): string | undefined {
  const forwardedFor = reqHeaders.get("x-forwarded-for");
  return (
    forwardedFor?.split(",")[0]?.trim() ||
    reqHeaders.get("x-real-ip")?.trim() ||
    undefined
  );
}
