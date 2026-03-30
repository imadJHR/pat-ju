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
} from "lucide-react";
import { useCart } from "@/hooks/use-cart";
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

const baseNavKeys = [
  "home",
  "products",
  "customCake",
  "about",
  "blog",
  "contact",
  "cart",
  "orderNow",
] as const;

type BaseNavKey = typeof baseNavKeys[number];
type TranslationKeys = BaseNavKey | ProductCategoryKey;

const createCategoryTranslations = (lang: "en" | "fr" | "ar") =>
  Object.fromEntries(
    Object.entries(productCategoryTranslations).map(([k, v]) => [k, v[lang]])
  ) as Record<ProductCategoryKey, string>;

const translations: Record<"en" | "fr" | "ar", Record<TranslationKeys, string>> = {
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
      ? "border-b border-amber-100/80 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
      : "bg-transparent";

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${headerClass}`}
        role="banner"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-3 transition-all duration-300 ${
              isScrolled ? "h-16" : "h-20"
            }`}
          >
            {/* LOGO */}
            <Link
              href="/"
              className="relative z-10 min-w-0 flex-shrink"
              aria-label="Go to homepage"
            >
              <h1 className="truncate font-great-vibes text-xl sm:text-2xl md:text-3xl lg:text-4xl text-amber-500 font-bold tracking-wide">
                Pâtisserie Les Jumeaux
              </h1>
            </Link>

            {/* DESKTOP NAV */}
            <DesktopNav language={language} pathname={pathname} />

            {/* ACTIONS */}
            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
              <NavActions language={language} />
              <button
                className="lg:hidden rounded-full p-2 transition-colors hover:bg-white/70"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-amber-600" />
                ) : (
                  <Menu className="h-6 w-6 text-amber-600" />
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
      className="hidden lg:flex items-center gap-x-1 xl:gap-x-2 rounded-full border border-white/60 bg-white/60 px-2 xl:px-3 py-2 shadow-sm backdrop-blur-md"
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
          <ProductDropdown key={item.key} item={item} t={t} pathname={pathname} />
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
      className={`relative flex items-center gap-1.5 rounded-full px-3 xl:px-4 py-2 text-sm font-medium transition-all duration-300 whitespace-nowrap ${
        active
          ? "bg-amber-500 text-white shadow-md"
          : "text-foreground/80 hover:bg-amber-50 hover:text-amber-600"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {Icon && <Icon className="h-4 w-4" />}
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
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
        className={`flex items-center gap-1.5 rounded-full px-3 xl:px-4 py-2 text-sm font-medium transition-all duration-300 whitespace-nowrap ${
          isActive
            ? "bg-amber-500 text-white shadow-md"
            : "text-foreground/80 hover:bg-amber-50 hover:text-amber-600"
        }`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {Icon && <Icon className="h-4 w-4" />}
        <span>{t[item.key]}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 top-full z-30 min-w-[230px] pt-3"
            role="menu"
            aria-label="Product categories"
          >
            <div className="rounded-2xl border border-amber-100 bg-white/95 p-2 shadow-[0_15px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl">
              {item.dropdown?.map((sub) => (
                <Link
                  key={sub.key}
                  href={sub.href}
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-foreground/80 transition-colors hover:bg-amber-50 hover:text-amber-600"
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
            transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
            className="fixed right-0 top-0 z-[101] flex h-full w-[88%] max-w-sm flex-col border-l border-amber-100 bg-gradient-to-b from-[#fffaf3] via-white to-[#fff3df] shadow-2xl sm:w-[420px] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-amber-100 bg-white/70 px-4 sm:px-5 py-4 backdrop-blur-md">
              <div className="min-w-0">
                <h2 className="font-playfair text-lg font-semibold text-foreground">
                  Menu
                </h2>
                <p className="truncate text-xs text-muted-foreground">
                  Pâtisserie Les Jumeaux
                </p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 transition-colors hover:bg-amber-50"
                aria-label="Close menu"
              >
                <X className="h-5 w-5 text-amber-600" />
              </button>
            </div>

            {/* LINKS */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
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
                        {Icon && <Icon className="h-5 w-5 shrink-0" />}
                        <span className="font-medium">{t[item.key]}</span>
                      </div>
                    </MobileLink>
                  );
                }

                return (
                  <div key={item.key}>
                    <button
                      onClick={() => setOpenProducts(!openProducts)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-all ${
                        isProductsActive
                          ? "bg-amber-500 text-white shadow-md"
                          : "bg-white/70 text-foreground hover:bg-amber-50"
                      }`}
                      aria-expanded={openProducts}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && <Icon className="h-5 w-5 shrink-0" />}
                        <span className="font-medium">{t[item.key]}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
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
                          transition={{ duration: 0.2 }}
                          className="ml-4 mt-2 overflow-hidden border-l border-amber-200 pl-4"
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
            <div className="border-t border-amber-100 bg-white/70 p-4 backdrop-blur-md">
              <p className="mb-3 text-sm text-muted-foreground">
                Besoin d&apos;un gâteau spécial ?
              </p>

              <Link href="/demande-gateau-personnalise" onClick={() => setIsOpen(false)}>
                <Button className="mb-3 w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md hover:from-amber-600 hover:to-amber-700">
                  <Cake className="mr-2 h-4 w-4" />
                  Commander un gâteau personnalisé
                </Button>
              </Link>

              <Link href="/products" onClick={() => setIsOpen(false)}>
                <Button className="w-full border border-amber-200 bg-white text-amber-600 hover:bg-amber-50">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  {t.orderNow}
                </Button>
              </Link>

              <p className="mt-3 text-center text-xs text-muted-foreground">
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
      className={`block rounded-2xl px-4 py-3 transition-all ${
        active
          ? "bg-amber-500 text-white shadow-md"
          : "bg-white/70 text-foreground hover:bg-amber-50"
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

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      setItemCount(getItemCount());
    }
  }, [items, isClient, getItemCount]);

  return (
    <>
      {/* CART */}
      <button
        onClick={openCart}
        className="group relative rounded-full border border-white/60 bg-white/70 p-2.5 shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:bg-white"
        aria-label={`${t.cart} (${itemCount} items)`}
      >
        <ShoppingCart className="h-5 w-5 text-foreground/80 transition-transform group-hover:scale-110" />

        <AnimatePresence>
          {isClient && itemCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -right-1 -top-1"
            >
              <Badge className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 p-0 text-[10px] text-white shadow-sm">
                {itemCount > 99 ? "99+" : itemCount}
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* ORDER BUTTON DESKTOP ONLY */}
      <div className="hidden md:block">
        <Link href="/products">
          <Button className="rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-4 lg:px-5 text-sm text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:from-amber-600 hover:to-amber-700">
            <ShoppingBag className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">{t.orderNow}</span>
            <span className="sm:hidden">Cmd</span>
          </Button>
        </Link>
      </div>
    </>
  );
}