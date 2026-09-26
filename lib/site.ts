export const SITE_URL = "https://www.lesjumeaux.ma";

export function siteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}
