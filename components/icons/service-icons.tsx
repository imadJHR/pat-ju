import { IconFrame, type IconProps } from "./shared";

type BrandIllustrationProps = Omit<IconProps, "strokeWidth">;

export function PresentedPastryIcon({ size = 64, ...props }: BrandIllustrationProps) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 96 96" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 65h60M25 70h46" />
    <path d="M28 59c1-18 10-31 20-31s19 13 20 31H28Z" />
    <path d="M36 58c0-11 5-19 12-19s12 8 12 19" strokeWidth="1.25" />
    <path d="M44 27c0-4 2-6 4-8 3 2 4 4 4 8" />
    <path d="M20 62h56" strokeWidth="2.1" />
    <path d="M48 14v3" strokeWidth="2.3" />
    <path d="M31 77h34" strokeWidth="1.1" />
    <path d="M26 50c-2 2-3 4-3 7m47-7c2 2 3 4 3 7" strokeWidth="1.1" />
    <path d="m72 23 2.5 4.5L79 30l-4.5 2.5L72 37l-2.5-4.5L65 30l4.5-2.5L72 23Z" fill="currentColor" stroke="none" />
  </svg>;
}

export function GiftBoxIcon({ size = 64, ...props }: BrandIllustrationProps) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 96 96" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 39h62v42H17z" />
    <path d="M14 32h68v11H14z" />
    <path d="M48 32v49" strokeWidth="1.8" />
    <path d="M47 31c-9 1-20-1-20-8 0-5 8-7 13-3 4 3 6 7 7 11Zm2 0c9 1 20-1 20-8 0-5-8-7-13-3-4 3-6 7-7 11Z" />
    <path d="M23 50h18m14 0h17M23 72h18m14 0h17" strokeWidth="1.1" />
    <path d="M44 47h8v27h-8z" fill="currentColor" stroke="none" opacity=".22" />
    <path d="m70 53 2 3.5 4 1.5-4 1.5-2 3.5-2-3.5-4-1.5 4-1.5 2-3.5Z" fill="currentColor" stroke="none" />
  </svg>;
}

export function OrderConciergeIcon({ size = 64, ...props }: BrandIllustrationProps) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 96 96" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 18h38l12 12v43H20z" />
    <path d="M58 18v13h12" />
    <path d="M30 42h22m-22 8h17m-17 8h12" strokeWidth="1.3" />
    <path d="M56 68c3-8 10-12 19-12 8 0 13 4 15 10v11H56V68Z" />
    <path d="M66 55v-4a9 9 0 0 1 18 0v4m-19 0h20v6H65z" />
    <path d="M71 69h8m-4-4v8" strokeWidth="1.2" />
    <path d="M18 29h-6m6 10H9" strokeWidth="1.1" />
    <path d="m77 38 1.7 3.3L82 43l-3.3 1.7L77 48l-1.7-3.3L72 43l3.3-1.7L77 38Z" fill="currentColor" stroke="none" />
  </svg>;
}

export function PastryIcon({ size = 24, ...props }: IconProps) {
  return <IconFrame size={size} {...props}><path d="M7 24h18l-2.2-10H9.2L7 24Z" /><path d="M9 14c1-5 4-8 7-8s6 3 7 8" /><path d="M12 13c1-3 2.5-4.5 4-4.5s3 1.5 4 4.5" strokeWidth="1.2" /><path d="M5 27h22" /></IconFrame>;
}

export function CakeIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M6 18h20v8H6zM4.5 14h23v4h-23z" /><path d="M10 14c0-3 4-3 4-6 0-1-1-2-1-3m7 9c0-3-4-3-4-6 0-1 1-2 1-3" /><path d="M9 22h2m4 0h2m4 0h2" strokeWidth="1.2" /></IconFrame>;
}

export function GiftMiniIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M6 13h20v13H6zM4 9h24v5H4zM16 9v17" /><path d="M16 9c-1-5-8-7-8-3 0 3 4 3 8 3Zm0 0c1-5 8-7 8-3 0 3-4 3-8 3Z" /></IconFrame>;
}

export function ConciergeMiniIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M6 6h16v16H6z" /><path d="M10 11h8m-8 4h5" strokeWidth="1.25" /><path d="M19 20c0-4 2-6 5-6s5 2 5 6v4H19z" /><path d="M21 14v-1a3 3 0 0 1 6 0v1" /></IconFrame>;
}

export function ChefCapIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M7 15a5 5 0 1 1 3-9 6 6 0 0 1 12 0 5 5 0 1 1 3 9v7H7v-7Z" /><path d="M7 17h18M11 22v4m10-4v4" strokeWidth="1.25" /></IconFrame>;
}

export function CroissantIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M4 20c-2-3 2-11 8-14 2-1 4 0 4 3 1-3 3-4 5-3 6 3 10 11 8 14-2 3-8 5-13 5S6 23 4 20Z" /><path d="M8 19c2-3 5-6 8-8m8 8c-2-3-5-6-8-8" strokeWidth="1.25" /><path d="M6 17c.5-2 1.4-3.6 2.5-5m17 0c1.1 1.4 2 3 2.5 5" strokeWidth="1" /></IconFrame>;
}

export function CelebrationCakeIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M7 25h18v-8H7zM4 17h24v-5H4zM9 12c0-3 3-3 3-6 0-1-1-2-1-3m11 9c0-3-3-3-3-6 0-1 1-2 1-3" /><path d="M11 21h2m4 0h2" strokeWidth="1.1" /><path d="M16 4v3" strokeWidth="1.4" /></IconFrame>;
}

export function CrownIcon(props: IconProps) {
  return <IconFrame {...props}><path d="m5 10 7 5 4-9 4 9 7-5-2 15H7L5 10Z" /><path d="M9 21h14m-14-3h14" strokeWidth="1.1" /><circle cx="5" cy="9" r="1.5" fill="currentColor" stroke="none" /><circle cx="27" cy="9" r="1.5" fill="currentColor" stroke="none" /></IconFrame>;
}

export function FrozenTreatIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M8 14a8 8 0 1 1 16 0v3H8v-3Z" /><path d="m10 18 6 9 6-9" /><path d="M13 10c.5-2 1.5-3 3-3m4 5c0-1.5-.5-2.5-1.5-3" strokeWidth="1.2" /></IconFrame>;
}

export function HeartIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 26S5 19 5 11a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 8-11 15-11 15Z" /><path d="M10 12c.4-1.5 1.2-2.3 2.7-2.6" strokeWidth="1.1" /></IconFrame>;
}

export function FlourishIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 4c2 5 4 7 10 8-6 1-8 3-10 9-2-6-4-8-10-9 6-1 8-3 10-8Z" /><path d="M26 19c.8 2 1.5 2.7 4 3-2.5.4-3.2 1.1-4 3-.8-1.9-1.5-2.6-4-3 2.5-.3 3.2-1 4-3Z" /><path d="M7 5v4m-2-2h4" strokeWidth="1.1" /></IconFrame>;
}
