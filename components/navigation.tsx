"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  Home,
  ShoppingBag,
  Cake,
  Users,
  FileText,
  Phone,
  UserCircle2,
} from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { CartDrawer } from "./cart-drawer";

/* ---------------------------------------------------------
   1. PRODUCT CATEGORY TRANSLATIONS
--------------------------------------------------------- */
const productCategoryTranslations = {
  patisseries: { fr: "Pâtisseries", en: "Pastries", ar: "حلويات" },
  boulangerie: { fr: "Boulangerie", en: "Bakery", ar: "مخبوزات" },
  viennoiserie: { fr: "Viennoiserie", en: "Viennoiserie", ar: "معجنات" },
  beldi: { fr: "Beldi", en: "Traditional", ar: "بلدي" },
  sale: { fr: "Salé", en: "Savory", ar: "مالح" },
};

type ProductCategoryKey = keyof typeof productCategoryTranslations;

type BaseNavKey =
  | "home"
  | "products"
  | "customCake"
  | "about"
  | "blog"
  | "contact"
  | "cart"
  | "orderNow";
type TranslationKeys = BaseNavKey | ProductCategoryKey;

const createCategoryTranslations = (lang: "en" | "fr" | "ar") =>
  Object.fromEntries(
    Object.entries(productCategoryTranslations).map(([k, v]) => [k, v[lang]])
  ) as Record<ProductCategoryKey, string>;

const translations: Record<
  "en" | "fr" | "ar",
  Record<TranslationKeys, string>
> = {
  en: {
    home: "Home",
    products: "Products",
    about: "About",
    contact: "Contact",
    blog: "Blog",
    cart: "Cart",
    orderNow: "Order Now",
    customCake: "Custom Cake",
    ...createCategoryTranslations("en"),
  },
  fr: {
    home: "Accueil",
    products: "Produits",
    about: "À Propos",
    contact: "Contact",
    blog: "Blog",
    cart: "Panier",
    orderNow: "Commander",
    customCake: "Gâteau Personnalisé",
    ...createCategoryTranslations("fr"),
  },
  ar: {
    home: "الرئيسية",
    products: "المنتجات",
    about: "من نحن",
    contact: "اتصل بنا",
    blog: "المدونة",
    cart: "السلة",
    orderNow: "اطلب الآن",
    customCake: "كيك حسب الطلب",
    ...createCategoryTranslations("ar"),
  },
};

const navIcons = {
  home: Home,
  products: ShoppingBag,
  customCake: Cake,
  about: Users,
  blog: FileText,
  contact: Phone,
  cart: ShoppingCart,
} as const;

interface SubNavItem {
  key: TranslationKeys;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface NavItem {
  key: TranslationKeys;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  dropdown?: SubNavItem[];
}

/* ---------------------------------------------------------
   2. NAV ITEMS
--------------------------------------------------------- */
function getNavItems(): NavItem[] {
  return [
    { key: "home", href: "/", icon: navIcons.home },
    {
      key: "products",
      href: "/products",
      icon: navIcons.products,
      dropdown: Object.keys(productCategoryTranslations).map((cat) => ({
        key: cat as ProductCategoryKey,
        href: `/products?category=${cat}`,
      })),
    },
    {
      key: "customCake",
      href: "/demande-gateau-personnalise",
      icon: navIcons.customCake,
    },
    { key: "about", href: "/about", icon: navIcons.about },
    { key: "blog", href: "/blog", icon: navIcons.blog },
    { key: "contact", href: "/contact", icon: navIcons.contact },
  ];
}

/* ---------------------------------------------------------
   3. MAIN NAVIGATION
--------------------------------------------------------- */
export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const language = "fr" as const;
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  const headerClass =
    isScrolled || !isHome
      ? "border-b border-[#cbad8c]/20 bg-white/90 backdrop-blur-xl shadow-sm"
      : "bg-transparent";

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${headerClass}`}
        role="banner"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${
              isScrolled ? "h-16 sm:h-18" : "h-18 sm:h-20"
            }`}
          >
            {/* LOGO */}
            <Link
              href="/"
              className="relative z-10 flex-shrink-0"
              aria-label="Go to homepage"
            >
              <h1 className="font-great-vibes text-2xl font-normal text-[#cbad8c] sm:text-3xl lg:text-4xl">
                Pâtisserie Les Jumeaux
              </h1>
            </Link>

            {/* DESKTOP NAV */}
            <DesktopNav language={language} pathname={pathname} />

            {/* ACTIONS */}
            <div className="flex items-center gap-2 sm:gap-3">
              <NavActions language={language} />
              <button
                className="rounded-full border border-[#cbad8c]/20 bg-white p-2 transition-all duration-300 hover:scale-105 hover:border-[#cbad8c]/40 lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 text-[#cbad8c]" />
                ) : (
                  <Menu className="h-5 w-5 text-[#cbad8c]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
        language={language}
        pathname={pathname}
      />

      <CartDrawer language={language} />
    </>
  );
}

/* ---------------------------------------------------------
   DESKTOP NAVIGATION
--------------------------------------------------------- */
function DesktopNav({
  language,
  pathname,
}: {
  language: "fr";
  pathname: string;
}) {
  const t = translations[language];
  const navItems = getNavItems();

  return (
    <nav
      className="hidden lg:flex items-center gap-1 rounded-full border border-[#cbad8c]/15 bg-white/80 px-2 py-2 shadow-sm backdrop-blur-md xl:gap-2"
      role="navigation"
      aria-label="Main menu"
    >
      {navItems.map((item) =>
        !item.dropdown ? (
          <DesktopLink
            key={item.key}
            label={t[item.key]}
            href={item.href}
            active={pathname === item.href}
            icon={item.icon}
          />
        ) : (
          <ProductDropdown
            key={item.key}
            item={item}
            t={t}
            pathname={pathname}
          />
        )
      )}
    </nav>
  );
}

function DesktopLink({
  label,
  href,
  active,
  icon: Icon,
}: {
  label: string;
  href: string;
  active: boolean;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link
      href={href}
      className={`relative flex items-center gap-2 rounded-full px-4 py-2 font-poppins text-sm font-medium transition-all duration-300 whitespace-nowrap ${
        active
          ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-md"
          : "text-neutral-700 hover:bg-[#cbad8c]/5 hover:text-[#cbad8c]"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
      <span>{label}</span>
    </Link>
  );
}

/* ---------------------------------------------------------
   DESKTOP PRODUCT DROPDOWN
--------------------------------------------------------- */
function ProductDropdown({
  item,
  t,
  pathname,
}: {
  item: NavItem;
  t: Record<TranslationKeys, string>;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const Icon = item.icon;
  const isActive = pathname.startsWith(item.href);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
      className="relative"
      ref={dropdownRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className={`flex items-center gap-2 rounded-full px-4 py-2 font-poppins text-sm font-medium transition-all duration-300 whitespace-nowrap ${
          isActive
            ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-md"
            : "text-neutral-700 hover:bg-[#cbad8c]/5 hover:text-[#cbad8c]"
        }`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
        <span>{t[item.key]}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full z-30 min-w-[240px] pt-2"
            role="menu"
            aria-label="Product categories"
          >
            <div className="rounded-2xl border border-[#cbad8c]/20 bg-white p-2 shadow-xl backdrop-blur-md">
              {item.dropdown?.map((sub) => (
                <Link
                  key={sub.key}
                  href={sub.href}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 font-poppins text-sm text-neutral-700 transition-all duration-200 hover:bg-[#cbad8c]/10 hover:text-[#cbad8c]"
                  role="menuitem"
                >
                  {t[sub.key]}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------------------------------------------------------
   MOBILE NAVIGATION
--------------------------------------------------------- */
function MobileNav({
  isOpen,
  setIsOpen,
  language,
  pathname,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  language: "fr";
  pathname: string;
}) {
  const [openProducts, setOpenProducts] = useState(false);
  const t = translations[language];
  const navItems = getNavItems();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-[101] flex h-full w-[85%] max-w-sm flex-col border-l border-[#cbad8c]/20 bg-white shadow-2xl sm:w-[380px] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-[#cbad8c]/10 bg-gradient-to-r from-[#cbad8c]/5 to-transparent px-5 py-4">
              <div>
                <h2 className="font-playfair text-xl font-semibold text-neutral-900">
                  Menu
                </h2>
                <p className="font-poppins text-xs text-neutral-600">
                  Pâtisserie Les Jumeaux
                </p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-[#cbad8c]/20 bg-white p-2 transition-all hover:scale-105 hover:border-[#cbad8c]/40"
                aria-label="Close menu"
              >
                <X className="h-5 w-5 text-[#cbad8c]" />
              </button>
            </div>

            {/* LINKS */}
            <div className="flex-1 space-y-2 overflow-y-auto p-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                const isProductsActive =
                  item.key === "products" && pathname.startsWith(item.href);

                if (!item.dropdown) {
                  return (
                    <MobileLink
                      key={item.key}
                      href={item.href}
                      active={isActive}
                      onClick={() => setIsOpen(false)}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && <Icon className="h-5 w-5 flex-shrink-0" />}
                        <span className="font-poppins font-medium">
                          {t[item.key]}
                        </span>
                      </div>
                    </MobileLink>
                  );
                }

                return (
                  <div key={item.key}>
                    <button
                      onClick={() => setOpenProducts(!openProducts)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ${
                        isProductsActive
                          ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-md"
                          : "bg-white text-neutral-700 hover:bg-[#cbad8c]/5 border border-[#cbad8c]/10"
                      }`}
                      aria-expanded={openProducts}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && <Icon className="h-5 w-5 flex-shrink-0" />}
                        <span className="font-poppins font-medium">
                          {t[item.key]}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 ${
                          openProducts ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {openProducts && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="ml-4 mt-2 overflow-hidden space-y-1 border-l-2 border-[#cbad8c]/30 pl-4"
                        >
                          {item.dropdown.map((sub) => (
                            <MobileLink
                              key={sub.key}
                              href={sub.href}
                              onClick={() => setIsOpen(false)}
                              className="py-2.5 text-sm"
                            >
                              {t[sub.key]}
                            </MobileLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* FOOTER CTA */}
            <div className="space-y-3 border-t border-[#cbad8c]/10 bg-gradient-to-t from-[#cbad8c]/5 to-transparent p-4">
              <p className="font-poppins text-sm text-neutral-600">
                Besoin d&apos;un gâteau spécial ?
              </p>

              <Link
                href="/demande-gateau-personnalise"
                onClick={() => setIsOpen(false)}
              >
                <Button className="w-full rounded-xl bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl">
                  <Cake className="mr-2 h-4 w-4" />
                  Gâteau personnalisé
                </Button>
              </Link>

              <Link href="/products" onClick={() => setIsOpen(false)}>
                <Button className="w-full rounded-xl border-2 border-[#cbad8c]/30 bg-white font-poppins text-sm font-semibold text-[#cbad8c] transition-all hover:bg-[#cbad8c]/5">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  {t.orderNow}
                </Button>
              </Link>

              <p className="text-center font-poppins text-xs text-neutral-500">
                Livraison disponible dans toute la région
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function MobileLink({
  href,
  children,
  active = false,
  onClick,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block rounded-2xl px-4 py-3 transition-all duration-300 ${
        active
          ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-md"
          : "bg-white text-neutral-700 hover:bg-[#cbad8c]/5 border border-[#cbad8c]/10"
      } ${className}`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

/* ---------------------------------------------------------
   NAV ACTIONS
--------------------------------------------------------- */
function NavActions({ language }: { language: "fr" }) {
  const { items, openCart, getItemCount } = useCart();
  const t = translations[language];
  const [itemCount, setItemCount] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      setItemCount(getItemCount());
    }
  }, [items, isClient, getItemCount]);

  const signedIn = !loading && !!user;

  return (
    <>
      {/* ACCOUNT */}
      {loading ? (
        <div className="h-9 w-9 rounded-full border border-[#cbad8c]/20 bg-white" />
      ) : signedIn ? (
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-9 w-9 rounded-full border border-[#cbad8c]/20",
            },
          }}
        />
      ) : (
        <SignInButton mode="modal">
          <button
            className="group relative rounded-full border border-[#cbad8c]/20 bg-white p-2.5 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#cbad8c]/40 hover:shadow-md"
            aria-label="Mon compte"
            title="Mon compte"
          >
            <UserCircle2 className="h-5 w-5 text-neutral-700 transition-colors group-hover:text-[#cbad8c]" />
          </button>
        </SignInButton>
      )}

      {/* CART */}
      <button
        onClick={openCart}
        className="group relative rounded-full border border-[#cbad8c]/20 bg-white p-2.5 shadow-sm transition-all duration-300 hover:scale-105 hover:border-[#cbad8c]/40 hover:shadow-md"
        aria-label={`${t.cart} (${itemCount} items)`}
      >
        <ShoppingCart className="h-5 w-5 text-neutral-700 transition-colors group-hover:text-[#cbad8c]" />

        <AnimatePresence>
          {isClient && itemCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -right-1.5 -top-1.5"
            >
              <Badge className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-red-600 px-1.5 font-poppins text-[10px] font-bold text-white shadow-md">
                {itemCount > 99 ? "99+" : itemCount}
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* ORDER BUTTON DESKTOP ONLY */}
      <div className="hidden md:block">
        <Link href="/products">
          <Button className="rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-5 py-2 font-poppins text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg lg:px-6">
            <ShoppingBag className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">{t.orderNow}</span>
            <span className="sm:hidden">Cmd</span>
          </Button>
        </Link>
      </div>
    </>
  );
}