"use client";

import { useState, useEffect } from "react";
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

interface SubNavItem {
  key: TranslationKeys;
  href: string;
}
interface NavItem {
  key: TranslationKeys;
  href: string;
  dropdown?: SubNavItem[];
}

/* ---------------------------------------------------------
   3. MAIN NAVIGATION COMPONENT
--------------------------------------------------------- */
export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const language = "fr" as const;

  // Shrink header on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Disable scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 border-b 
          ${isScrolled ? "bg-background/70 backdrop-blur-xl shadow-md" : "bg-background/95"}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all ${isScrolled ? "h-14" : "h-20"
              }`}
          >
            {/* LOGO */}
            <Link href="/" className="flex-shrink-0">
              <h1 className="font-great-vibes text-3xl md:text-4xl text-[#d4b05d] font-bold">
                Pâtisserie Les Jumeaux
              </h1>
            </Link>

            {/* DESKTOP NAV */}
            <DesktopNav language={language} pathname={pathname} />

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-1">
              <NavActions language={language} />
              <button
                className="md:hidden p-2"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="h-7 w-7" />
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
    { key: "home", href: "/" },

    {
      key: "products",
      href: "/products",
      dropdown: Object.keys(productCategoryTranslations).map((cat) => ({
        key: cat as ProductCategoryKey,
        href: `/products?category=${cat}`,
      })),
    },

    { key: "customCake", href: "/demande-gateau-personnalise" },
    { key: "about", href: "/about" },
    { key: "blog", href: "/blog" },
    { key: "contact", href: "/contact" },
  ];

  return (
    <nav className="hidden md:flex items-center gap-x-6 lg:gap-x-8">
      {navItems.map((item) =>
        !item.dropdown ? (
          <DesktopLink
            key={item.key}
            label={t[item.key]}
            href={item.href}
            active={pathname === item.href}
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

/* SMALL DESKTOP LINK COMPONENT FOR CLEANER CODE */
function DesktopLink({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative text-sm font-medium group ${active ? "text-amber-500" : "text-foreground"
        }`}
    >
      {label}
      <span
        className={`absolute -bottom-1 left-0 h-0.5 bg-amber-500 w-full scale-x-0 group-hover:scale-x-100 transition-transform ${active ? "scale-x-100" : ""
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

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className={`text-sm font-medium flex items-center gap-1 ${pathname.startsWith(item.href) ? "text-amber-500" : "text-foreground"
          }`}
      >
        {t[item.key]}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-20"
          >
            <div className="bg-background border shadow-lg rounded-lg w-56 p-2 space-y-1">
              {item.dropdown?.map((sub) => (
                <Link
                  key={sub.key}
                  href={sub.href}
                  className="block px-3 py-2 text-sm rounded-md hover:bg-muted"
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
   MOBILE NAVIGATION (FULL SCREEN SLIDE)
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
    { key: "home", href: "/" },
    {
      key: "products",
      href: "/products",
      dropdown: Object.keys(productCategoryTranslations).map((cat) => ({
        key: cat as ProductCategoryKey,
        href: `/products?category=${cat}`,
      })),
    },
    { key: "customCake", href: "/demande-gateau-personnalise" },
    { key: "about", href: "/about" },
    { key: "blog", href: "/blog" },
    { key: "contact", href: "/contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: "easeInOut" }}
            className="absolute right-0 top-0 h-full w-80 bg-background shadow-xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="font-playfair text-lg font-semibold">Menu</h2>
              <button onClick={() => setIsOpen(false)} className="p-2">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* NAVIGATION */}
            <div className="flex flex-col gap-y-1 p-4 overflow-y-auto">
              {navItems.map((item) =>
                !item.dropdown ? (
                  <MobileLink
                    key={item.key}
                    href={item.href}
                    active={pathname === item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {t[item.key]}
                  </MobileLink>
                ) : (
                  <div key={item.key}>
                    <button
                      onClick={() => setOpenProducts(!openProducts)}
                      className={`flex w-full justify-between items-center px-3 py-3 rounded-md text-left text-lg ${pathname.startsWith(item.href)
                          ? "bg-muted text-amber-500"
                          : "hover:bg-muted"
                        }`}
                    >
                      {t[item.key]}
                      <ChevronDown
                        className={`h-5 w-5 transition-transform ${openProducts ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <AnimatePresence>
                      {openProducts && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden flex flex-col ml-5 mt-1 border-l pl-4"
                        >
                          {item.dropdown.map((sub) => (
                            <MobileLink
                              key={sub.key}
                              href={sub.href}
                              onClick={() => setIsOpen(false)}
                            >
                              {t[sub.key]}
                            </MobileLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              )}
            </div>

            {/* ORDER NOW BUTTON */}
            <div className="p-4 border-t mt-auto">
              <Link href="/products">
                <Button className="w-full bg-amber-500 hover:bg-amber-500/90 text-white">
                  {t.orderNow}
                </Button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* SMALL MOBILE LINK COMPONENT */
function MobileLink({
  href,
  children,
  active = false,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block px-3 py-3 rounded-md text-lg transition ${active ? "bg-muted text-amber-600" : "hover:bg-muted"
        }`}
    >
      {children}
    </Link>
  );
}

/* ---------------------------------------------------------
   NAV ACTIONS (CART + ORDER NOW)
--------------------------------------------------------- */
function NavActions({ language }: { language: "fr" }) {
  const { openCart, getItemCount } = useCart();
  const t = translations[language];
  const [itemCount, setItemCount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  // Set isClient to true only on the client side
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Update item count only on the client side
  useEffect(() => {
    if (isClient) {
      setItemCount(getItemCount());
    }
  }, [getItemCount, isClient]);

  return (
    <>
      {/* CART BUTTON */}
      <button
        onClick={openCart}
        className="relative p-2 rounded-full hover:bg-muted transition"
      >
        <ShoppingCart className="h-5 w-5" />
        <AnimatePresence>
          {isClient && itemCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1"
            >
              <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full bg-red-600 text-white">
                {itemCount}
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* ORDER NOW BUTTON */}
      <div className="hidden md:block ml-2">
        <Link href="/products">
          <Button className="bg-[#d4b05d] hover:bg-amber-500 text-white">
            {t.orderNow}
          </Button>
        </Link>
      </div>
    </>
  );
}