// Keep shared links on the secure storefront while Pages provisions a certificate.
// Server-side HTTPS enforcement remains the primary redirect.
export function secureStorefront(href: string): string | null {
  const url = new URL(href);
  if (
    url.origin !== "http://fibermorte.com" &&
    url.origin !== "http://www.fibermorte.com"
  )
    return null;
  return "https://fibermorte.com" + url.pathname + url.search + url.hash;
}
