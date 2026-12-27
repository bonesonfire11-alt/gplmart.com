const blockedAdSensePrefixes = [
  "/access",
  "/account",
  "/admin",
  "/auth",
  "/checkout",
  "/forgot-password",
  "/login",
  "/payment",
  "/reset-password",
  "/signup",
];

export function shouldLoadAdSense(pathname: string): boolean {
  return !blockedAdSensePrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
