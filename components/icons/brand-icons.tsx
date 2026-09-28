import { IconFrame, type IconProps } from "./shared";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "./navigation-icons";
import {
  CalendarIcon,
  ClockIcon,
  ConfirmIcon,
  ConversationIcon,
  DocumentIcon,
  EmailIcon,
  FilterIcon,
  GiftIcon,
  InfoIcon,
  PastryBadgeIcon,
  PaymentIcon,
  PhoneIcon,
  ProductPreviewIcon,
  QuantityMinusIcon,
  QuantityPlusIcon,
  RemoveIcon,
  ShieldIcon,
  StarIcon,
  UploadIcon,
  DeliveryIcon,
  BookIcon,
  CelebrationIcon,
  DiamondIcon,
  IdeaIcon,
  LockIcon,
  LocationPinIcon,
  PriceTagIcon,
  SendIcon,
  WhatsAppMessageIcon,
} from "./commerce-icons";
import {
  AccountIcon,
  BoutiqueIcon,
  MenuIcon,
  SearchIcon,
  ShoppingBagIcon,
} from "./navigation-icons";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "./social-icons";
import {
  CakeIcon,
  ConciergeMiniIcon,
  GiftMiniIcon,
  GiftBoxIcon,
  OrderConciergeIcon,
  PresentedPastryIcon,
  PastryIcon,
  ChefCapIcon,
  CroissantIcon,
  CelebrationCakeIcon,
  CrownIcon,
  FrozenTreatIcon,
  HeartIcon,
  FlourishIcon,
} from "./service-icons";

export { IconFrame } from "./shared";
export type { IconProps } from "./shared";
export {
  SearchIcon,
  BoutiqueIcon,
  ShoppingBagIcon,
  MenuIcon,
  CloseIcon,
  AccountIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CalendarIcon,
  ClockIcon,
  ConfirmIcon,
  ConversationIcon,
  DocumentIcon,
  EmailIcon,
  FilterIcon,
  GiftIcon,
  InfoIcon,
  PastryBadgeIcon,
  PaymentIcon,
  PhoneIcon,
  ProductPreviewIcon,
  QuantityMinusIcon,
  QuantityPlusIcon,
  RemoveIcon,
  ShieldIcon,
  StarIcon,
  UploadIcon,
  DeliveryIcon,
  BookIcon,
  CelebrationIcon,
  DiamondIcon,
  IdeaIcon,
  LockIcon,
  LocationPinIcon,
  PriceTagIcon,
  SendIcon,
  WhatsAppMessageIcon,
  InstagramIcon,
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
  CakeIcon,
  GiftBoxIcon,
  OrderConciergeIcon,
  PresentedPastryIcon,
  PastryIcon,
  ChefCapIcon,
  CroissantIcon,
  CelebrationCakeIcon,
  CrownIcon,
  FrozenTreatIcon,
  HeartIcon,
  FlourishIcon,
  GiftMiniIcon,
  ConciergeMiniIcon,
};

export const ArrowUpRight = ArrowUpRightIcon;
export const ArrowRight = ArrowRightIcon;
export const ArrowLeft = ArrowLeftIcon;
export const ChevronLeft = ChevronLeftIcon;
export const ChevronRight = ChevronRightIcon;
export const ChevronDown = ChevronDownIcon;
export const ArrowDown = ArrowDownIcon;
export const ArrowUp = ArrowUpIcon;
export const Menu = MenuIcon;
export const Search = SearchIcon;
export const ShoppingBag = ShoppingBagIcon;
export const UserCircle2 = AccountIcon;
export const User = AccountIcon;
export const X = CloseIcon;
export const XIcon = CloseIcon;
export const MapPin = BoutiqueIcon;
export const Plus = QuantityPlusIcon;
export const Minus = QuantityMinusIcon;
export const Check = ConfirmIcon;
export const CheckIcon = ConfirmIcon;
export const CheckCircle2 = ConfirmIcon;
export const Phone = PhoneIcon;
export const Mail = EmailIcon;
export const Clock = ClockIcon;
export const Star = StarIcon;
export const Gift = GiftMiniIcon;
export const CakeSlice = PastryBadgeIcon;
export const Heart = HeartIcon;
export const HandHeart = ConciergeMiniIcon;
export const FileText = DocumentIcon;
export const ScrollText = DocumentIcon;
export const Upload = UploadIcon;
export const Truck = DeliveryIcon;
export const Banknote = PaymentIcon;
export const Instagram = InstagramIcon;
export const Facebook = FacebookIcon;
export const Sparkles = FlourishIcon;
export const BookOpen = BookIcon;
export const Crown = CrownIcon;
export const ChefHat = ChefCapIcon;
export const Croissant = CroissantIcon;
export const Eye = ProductPreviewIcon;
export const Calendar = CalendarIcon;
export const CalendarCheck = CalendarIcon;
export const SlidersHorizontal = FilterIcon;
export const Info = InfoIcon;
export const MessageSquarePlus = ConversationIcon;
export const MessageCircle = ConversationIcon;
export const Send = SendIcon;
export const Lightbulb = IdeaIcon;
export const Gem = DiamondIcon;
export const Trash2 = RemoveIcon;
export const Loader2 = LoadingMark;
export const LockKeyhole = LockIcon;
export const ShieldCheck = ShieldIcon;
export const PartyPopper = CelebrationIcon;
export const IceCream = FrozenTreatIcon;
export const Bookmark = DocumentIcon;
export const BookmarkCheck = ConfirmIcon;
export const Share2 = ArrowUpRightIcon;
export const Twitter = TwitterIcon;
export const Linkedin = LinkedinIcon;
export const ChevronUpIcon = ArrowUpIcon;
export const CircleIcon = CircleMark;
export const Circle = CircleMark;

function LoadingMark(props: IconProps) {
  return <IconFrame {...props}><path d="M7 17c1.6-5 4.6-8 9-8s7.4 3 9 8" /><path d="M16 5v4m-3 0h6" strokeWidth="1.2" /><path d="M10 21h12" /></IconFrame>;
}

function CircleMark(props: IconProps) {
  return <IconFrame {...props}><circle cx="16" cy="16" r="8" /><circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" /></IconFrame>;
}
