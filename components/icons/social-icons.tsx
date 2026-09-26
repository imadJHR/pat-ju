import { IconFrame, type IconProps } from "./shared";

export function InstagramIcon(props: IconProps) {
  return <IconFrame {...props}><rect x="5" y="5" width="22" height="22" rx="6" /><circle cx="16" cy="16" r="5" /><circle cx="23" cy="9" r="1" fill="currentColor" stroke="none" /></IconFrame>;
}
export function FacebookIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M19 28V17h5l1-5h-6V9c0-2 1-3 3-3h3V2h-5c-5 0-8 3-8 8v2H8v5h4v11" fill="currentColor" stroke="none" /></IconFrame>;
}
export function TwitterIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M27 8c-1 .5-2 .8-3 .9a5 5 0 0 0 2-3 10 10 0 0 1-3.2 1.2A5 5 0 0 0 14 11.7c-4.2-.2-8-2.2-10.5-5.3a5 5 0 0 0 1.5 6.7c-.8 0-1.6-.3-2.2-.6v.1c0 2.5 1.8 4.6 4.2 5.1-.7.2-1.5.3-2.2.1.7 2.1 2.6 3.6 4.9 3.7A10 10 0 0 1 3 23.7a14 14 0 0 0 7.7 2.2c9.2 0 14.2-7.6 14.2-14.2v-.6A10 10 0 0 0 27 8Z" fill="currentColor" stroke="none" /></IconFrame>;
}
export function LinkedinIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M6 12v15M6 6v.1M12 27V12h5v2c1-2 6-3 8 1 1 1 1 3 1 5v7h-5v-7c0-3-1-4-3-4s-3 1-3 4v7h-3Z" /><circle cx="6" cy="6" r="2" fill="currentColor" stroke="none" /></IconFrame>;
}
