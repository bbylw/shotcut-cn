/** Prefix a public asset path with Vite's base so the site works at a domain root or a subpath. */
export function asset(path: string) {
  const clean = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}
