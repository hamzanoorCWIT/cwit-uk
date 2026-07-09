/**
 * Internal/demo routes that must not be reachable in production.
 */
export const STAGING_ROUTE_PREFIXES = [
  "/flutter-app",
  "/flutter-app-1",
  "/flutter-app-2",
  "/flutter-app-3",
  "/flutter-app-4",
  "/flutter-app-5",
  "/flutter-app-6",
  "/flutter-app-7",
  "/flutter-app-8",
  "/flutter-app-9",
  "/new-home",
  "/wp-vip",
] as const;

export function isStagingRoute(pathname: string): boolean {
  return STAGING_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}
