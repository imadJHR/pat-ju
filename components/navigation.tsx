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

/* ---------------------------------------------------------
   2. NAV KEYS
--------------------------------------------------------- */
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

/* ---------------------------------------------------------
   3. ICON MAPPING
--------------------------------------------------------- */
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
   4. MAIN NAVIGATION COMPONENT
--------------------------------------------------------- */
export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const language = "fr" as const;

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Shrink header on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Disable scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
          isScrolled 
            ? "bg-background/90 backdrop-blur-xl shadow-md" 
            : "bg-background/95 backdrop-blur-sm"
        }`}
        role="banner"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all ${
              isScrolled ? "h-14" : "h-20"
            }`}
          >
            {/* LOGO - Responsive sizing */}
            <Link href="/" className="flex-shrink-0 z-10" aria-label="Go to homepage">
              <h1 className="font-great-vibes text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#d4b05d] font-bold whitespace-nowrap">
                Pâtisserie Les Jumeaux
              </h1>
            </Link>

            {/* DESKTOP NAV */}
            <DesktopNav language={language} pathname={pathname} />

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-1 sm:gap-2">
              <NavActions language={language} isMobile={isMobile} />
              <button 
                className="md:hidden p-2 relative z-10"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 sm:h-7 sm:w-7" />
                ) : (
                  <Menu className="h-6 w-6 sm:h-7 sm:w-7" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE NAV */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        setIsOpen={setIsMobileMenuOpen}
        language={language}
        pathname={pathname}
      />

      {/* Cart Drawer */}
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

  const navItems: NavItem[] = [
    { 
      key: "home", 
      href: "/", 
      icon: navIcons.home 
    },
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
      icon: navIcons.customCake 
    },
    { 
      key: "about", 
      href: "/about", 
      icon: navIcons.about 
    },
    { 
      key: "blog", 
      href: "/blog", 
      icon: navIcons.blog 
    },
    { 
      key: "contact", 
      href: "/contact", 
      icon: navIcons.contact 
    },
  ];

  return (
    <nav 
      className="hidden md:flex items-center gap-x-4 lg:gap-x-6 xl:gap-x-8"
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
      className={`relative text-sm font-medium group flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${
        active 
          ? "text-amber-600 bg-amber-50" 
          : "text-foreground hover:text-amber-500 hover:bg-amber-50/50"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {Icon && <Icon className="h-4 w-4" />}
      <span>{label}</span>
      <span
        className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-amber-500 w-3/4 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
          active ? "scale-x-100" : ""
        }`}
      ></span>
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

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = pathname.startsWith(item.href);

  return (
    <motion.div
      className="relative"
      ref={dropdownRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className={`text-sm font-medium flex items-center gap-1.5 px-2 py-1 rounded-lg transition-colors ${
          isActive
            ? "text-amber-600 bg-amber-50"
            : "text-foreground hover:text-amber-500 hover:bg-amber-50/50"
        }`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {Icon && <Icon className="h-4 w-4" />}
        <span>{t[item.key]}</span>
        <ChevronDown 
          className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} 
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 pt-2 z-20 min-w-[200px]"
            role="menu"
            aria-label="Product categories"
          >
            <div className="bg-background border shadow-lg rounded-lg p-2 space-y-0.5">
              {item.dropdown?.map((sub) => (
                <Link
                  key={sub.key}
                  href={sub.href}
                  className="block px-3 py-2.5 text-sm rounded-md hover:bg-muted transition-colors flex items-center gap-2"
                  role="menuitem"
                >
                  {sub.icon && <sub.icon className="h-3.5 w-3.5" />}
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

  const navItems: NavItem[] = [
    { 
      key: "home", 
      href: "/", 
      icon: navIcons.home 
    },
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
      icon: navIcons.customCake 
    },
    { 
      key: "about", 
      href: "/about", 
      icon: navIcons.about 
    },
    { 
      key: "blog", 
      href: "/blog", 
      icon: navIcons.blog 
    },
    { 
      key: "contact", 
      href: "/contact", 
      icon: navIcons.contact 
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            role="presentation"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-xs bg-background shadow-xl z-[101] md:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* HEADER */}
            <div className="p-4 border-b flex justify-between items-center bg-white/50 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-[#d4b05d]/20 rounded-lg flex items-center justify-center">
                  <Cake className="h-5 w-5 text-[#d4b05d]" />
                </div>
                <div>
                  <h2 className="font-playfair text-lg font-semibold">Menu</h2>
                  <p className="text-xs text-muted-foreground">Pâtisserie Les Jumeaux</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* NAVIGATION ITEMS */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                const isProductsActive = item.key === "products" && pathname.startsWith(item.href);

                if (!item.dropdown) {
                  return (
                    <MobileLink
                      key={item.key}
                      href={item.href}
                      active={isActive}
                      onClick={() => setIsOpen(false)}
                      className={isActive ? "bg-amber-50 text-amber-600 border-l-4 border-amber-500" : ""}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && <Icon className="h-5 w-5" />}
                        <span className="font-medium">{t[item.key]}</span>
                      </div>
                    </MobileLink>
                  );
                }

                return (
                  <div key={item.key} className="mb-1">
                    <button
                      onClick={() => setOpenProducts(!openProducts)}
                      className={`flex w-full justify-between items-center px-4 py-3.5 rounded-lg text-left ${
                        isProductsActive
                          ? "bg-amber-50 text-amber-600 border-l-4 border-amber-500"
                          : "hover:bg-muted"
                      }`}
                      aria-expanded={openProducts}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && <Icon className="h-5 w-5" />}
                        <span className="font-medium">{t[item.key]}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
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
                          className="overflow-hidden flex flex-col ml-8 mt-1 border-l pl-4 space-y-0.5"
                        >
                          {item.dropdown.map((sub) => (
                            <MobileLink
                              key={sub.key}
                              href={sub.href}
                              onClick={() => setIsOpen(false)}
                              className="py-2.5"
                            >
                              <span className="text-sm">{t[sub.key]}</span>
                            </MobileLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* CTA SECTION */}
            <div className="p-4 border-t bg-gradient-to-t from-amber-50/50 to-transparent">
              <div className="mb-3">
                <p className="text-sm text-muted-foreground mb-2">Besoin d'un gâteau spécial ?</p>
                <Link href="/demande-gateau-personnalise" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg">
                    <Cake className="mr-2 h-4 w-4" />
                    Commander un gâteau personnalisé
                  </Button>
                </Link>
              </div>
              
              <Link href="/products" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-[#d4b05d] hover:bg-[#d4b05d]/90 text-white">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  {t.orderNow}
                </Button>
              </Link>
              
              <p className="text-xs text-center text-muted-foreground mt-3">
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
      className={`block px-4 py-3 rounded-lg transition-colors ${className} ${
        active 
          ? "bg-amber-50 text-amber-600 font-medium" 
          : "hover:bg-muted"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

/* ---------------------------------------------------------
   NAV ACTIONS (CART + ORDER NOW)
--------------------------------------------------------- */
function NavActions({ language, isMobile = false }: { language: "fr"; isMobile?: boolean }) {
  const { items, openCart, getItemCount } = useCart();
  const t = translations[language];
  const [itemCount, setItemCount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  // Ensure rendering only on client
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Update count when cart changes
  useEffect(() => {
    if (isClient) {
      setItemCount(getItemCount());
    }
  }, [items, isClient, getItemCount]);

  return (
    <>
      {/* CART BUTTON */}
      <button
        onClick={openCart}
        className="relative p-2 rounded-full hover:bg-muted transition-colors group"
        aria-label={`${t.cart} (${itemCount} items)`}
      >
        <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 group-hover:scale-110 transition-transform" />
        
        <AnimatePresence>
          {isClient && itemCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1"
            >
              <Badge 
                className="h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full bg-red-600 text-white shadow-sm"
                aria-live="polite"
                aria-atomic="true"
              >
                {itemCount > 99 ? "99+" : itemCount}
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* ORDER NOW BUTTON - Hidden on mobile in navigation (shown in mobile menu) */}
      {!isMobile && (
        <div className="hidden md:block ml-1 lg:ml-2">
          <Link href="/products">
            <Button 
              className="bg-gradient-to-r from-[#d4b05d] to-amber-500 hover:from-amber-500 hover:to-[#d4b05d] text-white shadow-md hover:shadow-lg transition-all duration-300 px-4 py-2 h-auto text-sm font-medium"
              size={isMobile ? "sm" : "default"}
            >
              <ShoppingBag className="mr-2 h-3.5 w-3.5" />
              {t.orderNow}
            </Button>
          </Link>
        </div>
      )}
    </>
  );
}