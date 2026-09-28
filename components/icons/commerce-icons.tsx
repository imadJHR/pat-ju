import { IconFrame, type IconProps } from "./shared";
import { GiftMiniIcon, PastryIcon } from "./service-icons";

export function QuantityPlusIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 6v20M6 16h20" /></IconFrame>;
}
export function QuantityMinusIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M7 16h18" /></IconFrame>;
}
export function ConfirmIcon(props: IconProps) {
  return <IconFrame {...props}><path d="m7 17 6 5L26 8" strokeWidth="1.9" /><path d="M6 9c2-3 5-4 9-4" strokeWidth="1.1" /></IconFrame>;
}
export function PaymentIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M5 10h22v15H5zM4 8l12-4 12 4" /><path d="M9 14v7m6-7v7m6-7v7M4 25h24" strokeWidth="1.3" /></IconFrame>;
}
export function DeliveryIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M4 9h14v14H4zM18 14h5l5 5v4h-10z" /><circle cx="9" cy="25" r="2" /><circle cx="23" cy="25" r="2" /><path d="M7 13h8m-8 4h5" strokeWidth="1.2" /></IconFrame>;
}
export function CalendarIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M6 8h20v18H6zM10 5v6m12-6v6M6 13h20" /><path d="M11 18h3m3 0h3m-9 4h3" strokeWidth="1.25" /></IconFrame>;
}
export function DocumentIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M7 4h12l6 6v18H7zM19 4v7h6" /><path d="M11 17h10m-10 4h10" strokeWidth="1.2" /></IconFrame>;
}
export function UploadIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 21V8m-5 5 5-5 5 5M7 21h18" /></IconFrame>;
}
export function ProductPreviewIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z" /><circle cx="16" cy="16" r="3.5" /><path d="M7 11c2-2 4-3 7-3" strokeWidth="1.1" /></IconFrame>;
}
export function FilterIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M5 8h22M8 16h16m-11 8h6" /><path d="M11 6v4m10 4v4m-5 4v4" strokeWidth="2.4" /></IconFrame>;
}
export function ClockIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 4c7 0 12 5 12 12s-5 12-12 12S4 23 4 16 9 4 16 4Z" /><path d="M16 9v7l5 3" /><path d="M11 3h10" strokeWidth="1.1" /></IconFrame>;
}
export function PhoneIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M9 5c1-1 3-1 4 0l2 4-3 3c1 3 3 5 6 6l3-3 4 2c1 1 1 3 0 4-2 3-5 4-8 2-6-3-11-8-13-14-1-2 1-4 5-4Z" /><path d="m9 5 2 4m10 6 4 2" strokeWidth="1.1" /></IconFrame>;
}
export function EmailIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M4 9h24v17H4z" /><path d="m5 11 11 8 11-8" /><path d="M8 6h16" strokeWidth="1.1" /></IconFrame>;
}
export function ConversationIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M5 6h19v14H12l-7 5z" /><path d="M10 12h9m-9 4h6" strokeWidth="1.2" /><path d="M24 10h4v12h-4" strokeWidth="1.2" /></IconFrame>;
}
export function RemoveIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M8 9h16l-1 18H9L8 9Zm-3-4h22M13 5V3h6v2m-4 8v10m4-10v10" /></IconFrame>;
}
export function StarIcon(props: IconProps) {
  return <IconFrame {...props}><path d="m16 4 3.3 8.2 8.7 3.8-8.7 3.8L16 28l-3.3-8.2L4 16l8.7-3.8L16 4Z" /><path d="M16 10v12" strokeWidth="1" /></IconFrame>;
}
export function PastryBadgeIcon(props: IconProps) { return <PastryIcon {...props} />; }
export function GiftIcon(props: IconProps) { return <GiftMiniIcon {...props} />; }
export function InfoIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 4c7 0 12 5 12 12S23 28 16 28 4 23 4 16 9 4 16 4Z" /><path d="M16 15v7m0-12h.1" /></IconFrame>;
}
export function ShieldIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 4 27 8v8c0 6-5 10-11 13-6-3-11-7-11-13V8l11-4Z" /><path d="m11 16 4 4 7-8" /></IconFrame>;
}
export function LockIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M8 14V9a8 8 0 0 1 16 0v5" /><path d="M6 14h20v14H6z" /><circle cx="16" cy="20" r="1.5" /><path d="M16 22v2" strokeWidth="1.2" /></IconFrame>;
}
export function BookIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M5 6h9a5 5 0 0 1 5 5v16a5 5 0 0 0-5-5H5z" /><path d="M27 6h-8a5 5 0 0 0-5 5" /><path d="M27 6v16h-8a5 5 0 0 0-5 5" /><path d="M9 12h3m-3 4h3" strokeWidth="1.1" /></IconFrame>;
}
export function LocationPinIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M16 28s9-9 9-16a9 9 0 1 0-18 0c0 7 9 16 9 16Z" /><circle cx="16" cy="12" r="3" /><path d="M11 25h10" strokeWidth="1.1" /></IconFrame>;
}
export function PriceTagIcon(props: IconProps) {
  return <IconFrame {...props}><path d="m5 16 11-12h11v11L15 27 5 17v-1Z" /><circle cx="22" cy="10" r="1.5" /><path d="m11 17 6-6m-5 2 1 1m4 3 1 1" strokeWidth="1.2" /></IconFrame>;
}
export function WhatsAppMessageIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M6 6h20v15H13l-7 5z" /><path d="M12 12c1 3 3 5 6 6l2-2 3 1v2c0 1-1 2-2 2-6-1-11-6-12-12 0-1 1-2 2-2h2l1 3-2 2Z" strokeWidth="1.35" /></IconFrame>;
}
export function IdeaIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M10 14a8 8 0 1 1 12 0c-2 2-2 3-2 5h-8c0-2 0-3-2-5Z" /><path d="M12 23h8m-7 3h6m-3-23V1M5 8 2 6m25 2 3-2" strokeWidth="1.25" /></IconFrame>;
}
export function DiamondIcon(props: IconProps) {
  return <IconFrame {...props}><path d="m10 4 12 0 7 9-13 16L3 13l7-9Z" /><path d="m10 4 2 9m10-9-2 9M3 13h26" strokeWidth="1.1" /></IconFrame>;
}
export function CelebrationIcon(props: IconProps) {
  return <IconFrame {...props}><path d="m7 27 9-17 9 17H7Z" /><path d="M16 10V4m-6 4L7 4m15 4 3-4M6 18l-4-1m25 0 3-1" /><circle cx="16" cy="6" r="1.1" fill="currentColor" stroke="none" /></IconFrame>;
}
export function SendIcon(props: IconProps) {
  return <IconFrame {...props}><path d="M4 17 28 5l-9 23-4-10-11-1Z" /><path d="m15 18 7-8" strokeWidth="1.2" /></IconFrame>;
}
