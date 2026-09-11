import { shadcn } from "@clerk/ui/themes";

/**
 * Shared Clerk appearance for the site's cream, coffee and gold visual system.
 * Keeping this in one place means hosted auth screens, modal auth flows and
 * the UserButton stay visually consistent without changing authentication
 * behaviour.
 */
export const clerkAppearance = {
  theme: shadcn,
  variables: {
    colorPrimary: "#b47720",
    colorPrimaryForeground: "#fffaf2",
    colorForeground: "#34231a",
    colorMutedForeground: "#735c4d",
    colorBackground: "#fffaf2",
    colorInput: "#fffaf2",
    colorInputForeground: "#34231a",
    colorNeutral: "#806b5e",
    colorBorder: "rgba(185, 129, 47, 0.35)",
    colorRing: "rgba(180, 119, 32, 0.35)",
    colorModalBackdrop: "rgba(34, 21, 14, 0.58)",
    fontFamily: "var(--font-poppins), sans-serif",
    fontFamilyButtons: "var(--font-poppins), sans-serif",
    borderRadius: "0px",
  },
  elements: {
    rootBox: "w-full",
    cardBox: "w-full",
    card: "border border-[#b9812f]/35 bg-[#fffaf2] shadow-[0_18px_45px_rgba(52,35,26,0.08)]",
    logoBox: "mx-auto",
    logoImage: "max-h-14 w-auto object-contain",
    headerTitle: "font-playfair text-3xl font-semibold text-[#34231a]",
    headerSubtitle: "font-poppins text-sm text-[#735c4d]",
    formFieldLabel: "font-poppins text-xs font-semibold uppercase tracking-[0.08em] text-[#704717]",
    formFieldInput:
      "h-12 rounded-none border-[#b9812f]/35 bg-[#fffaf2] font-poppins text-sm text-[#34231a] shadow-none placeholder:text-[#9c8778] focus:border-[#b47720] focus:ring-1 focus:ring-[#b47720]/30",
    formFieldAction: "font-poppins text-xs text-[#b47720] hover:text-[#34231a]",
    formButtonPrimary:
      "h-12 rounded-none border border-[#34231a] bg-[#34231a] font-poppins text-xs font-bold uppercase tracking-[0.1em] text-white shadow-none transition-colors hover:border-[#b47720] hover:bg-[#b47720]",
    socialButtonsBlockButton:
      "h-12 rounded-none border-[#b9812f]/35 bg-white font-poppins text-xs font-semibold text-[#34231a] shadow-none hover:bg-[#f2e6d2]",
    socialButtonsBlockButtonText: "font-poppins text-xs font-semibold text-[#34231a]",
    dividerLine: "bg-[#b9812f]/25",
    dividerText: "font-poppins text-[10px] uppercase tracking-[0.12em] text-[#806b5e]",
    footer: "border-[#b9812f]/25 bg-transparent",
    footerActionText: "font-poppins text-sm text-[#735c4d]",
    footerActionLink: "font-poppins font-semibold text-[#b47720] hover:text-[#34231a]",
    formFieldErrorText: "font-poppins text-xs text-red-700",
    alert: "border border-[#b47720]/35 bg-[#f8ead8]",
    alertText: "font-poppins text-sm text-[#34231a]",
    identityPreview: "border border-[#b9812f]/25 bg-[#f9eee2]",
    userButtonPopoverCard:
      "border border-[#b9812f]/35 bg-[#fffaf2] shadow-[0_16px_36px_rgba(52,35,26,0.14)]",
    userButtonPopoverActionButton:
      "font-poppins text-sm text-[#34231a] hover:bg-[#f2e6d2]",
    userButtonPopoverFooter: "border-[#b9812f]/25 bg-transparent",
    userPreviewMainIdentifier: "font-poppins font-semibold text-[#34231a]",
    userPreviewSecondaryIdentifier: "font-poppins text-xs text-[#735c4d]",
    avatarBox: "h-9 w-9 rounded-none border border-[#a8742a]/35",
    userButtonAvatarBox: "h-9 w-9 rounded-none border border-[#a8742a]/35",
  },
  options: {
    logoImageUrl: "/logo.png",
    logoLinkUrl: "/",
    logoPlacement: "inside",
    socialButtonsVariant: "blockButton",
    socialButtonsPlacement: "top",
    showOptionalFields: false,
    shimmer: false,
  },
} as const;
