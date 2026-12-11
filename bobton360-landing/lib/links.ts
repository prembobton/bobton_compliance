/**
 * Where the landing page's account links (sign up, sign in, book a demo, support) go. This static site has no
 * account pages of its own: set NEXT_PUBLIC_APP_URL (e.g. https://bobton360.com) at build time to send them to the
 * live Bobton360 site; without it they scroll to the "Book a demo" section of this page.
 */
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/+$/, "");

export function appLink(path: string): string {
  return APP_URL ? `${APP_URL}${path}` : "#demo";
}
