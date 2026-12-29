export const SITE_URL = "https://lesjumeaux.ma";

export function siteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}
