"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, UserCircle2, X } from "@/components/brand-icons";
import { SignInButton, UserButton } from "@clerk/nextjs";

import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { CartDrawer } from "./cart-drawer";
import { clerkUserButtonAppearance } from "@/components/clerk-appearance";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Produits", href: "/products" },
  { label: "Sur mesure", href: "/demande-gateau-personnalise" },
  { label: "À propos", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Recrutement", href: "/recrutement" },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productSearch, setProductSearch] = useState("");

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileOpen]);

  useEffect(() => setMobileOpen(false), [pathname]);

  const handleProductSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = productSearch.trim();
    if (!query) {
      router.push("/products");
      setMobileOpen(false);
      return;
    }
    router.push(`/products?q=${encodeURIComponent(query)}`);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-[72px] border-b border-[#b9812f]/30 bg-[#fffaf2]/95 backdrop-blur-xl">
        <div className="relative mx-auto flex h-full w-full max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-16">
          <Link href="/" aria-label="Les Jumeaux, accueil" className="flex shrink-0 items-center gap-3">
            <span className="relative h-12 w-12 shrink-0">
              <Image src="/logo.png" alt="" fill className="object-contain" sizes="48px" />
            </span>
            <span className="hidden font-poppins text-[11px] font-bold uppercase leading-[1.15] tracking-[0.08em] text-[#34231a] sm:block">
              Pâtisserie<br />Les Jumeaux
            </span>
          </Link>

          <nav className="hidden items-center gap-4 lg:flex xl:gap-5" aria-label="Navigation principale">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#b47720] after:transition-all ${
                    active
                      ? "text-[#9b651d] after:w-full"
                      : "text-[#4b3428] after:w-0 hover:text-[#9b651d] hover:after:w-full"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <form onSubmit={handleProductSearch} className="hidden min-w-0 flex-1 justify-center xl:flex">
            <label className="relative block w-full max-w-[220px]">
              <span className="sr-only">Rechercher un produit</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9a6828]" />
              <input
                type="search"
                value={productSearch}
                onChange={(event) => setProductSearch(event.target.value)}
                placeholder="Chercher un produit..."
                className="h-10 w-full border border-[#a8742a]/35 bg-white/45 pl-9 pr-3 font-poppins text-xs text-[#34231a] outline-none transition-colors placeholder:text-[#806b5e]/70 focus:border-[#34231a] focus:bg-white"
              />
            </label>
          </form>

          <div
            className="absolute top-1/2 flex -translate-y-1/2 items-center gap-1 sm:static sm:translate-y-0 sm:gap-2"
            style={{ right: 20 }}
          >
            <div className="hidden sm:block">
              <AccountAction />
            </div>
            <CartAction />
            <Link
              href="/products"
              className="hidden border border-[#34231a] bg-[#34231a] px-5 py-3 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#b47720] md:inline-flex"
            >
              Commander
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center border border-[#a8742a]/40 text-[#34231a] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Fermer le menu"
              className="fixed inset-0 z-[80] bg-[#22150e]/45 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu mobile"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="fixed right-0 top-0 z-[90] flex h-dvh w-[88%] max-w-sm flex-col border-l border-[#b9812f]/40 bg-[#fffaf2] p-6 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#b9812f]/30 pb-5">
                <div className="relative h-14 w-36">
                  <Image src="/logo.png" alt="Les Jumeaux" fill className="object-contain object-left" sizes="144px" />
                </div>
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Fermer" className="grid h-10 w-10 place-items-center border border-[#a8742a]/40">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col justify-center" aria-label="Navigation mobile">
                <form onSubmit={handleProductSearch} className="mb-6">
                  <label className="relative block">
                    <span className="sr-only">Rechercher un produit</span>
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a6828]" />
                    <input
                      type="search"
                      value={productSearch}
                      onChange={(event) => setProductSearch(event.target.value)}
                      placeholder="Chercher un produit..."
                      className="h-12 w-full border border-[#a8742a]/40 bg-white/55 pl-11 pr-4 font-poppins text-sm text-[#34231a] outline-none placeholder:text-[#806b5e]/70 focus:border-[#34231a]"
                    />
                  </label>
                </form>
                {navItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-4 border-b border-[#b9812f]/25 py-4 font-poppins text-2xl font-bold tracking-[-0.035em] text-[#34231a]"
                  >
                    <span className="font-poppins text-[10px] font-semibold text-[#a8742a]">0{index + 1}</span>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link href="/products" className="flex items-center justify-between bg-[#34231a] px-5 py-4 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-white">
                Commander <ShoppingBag className="h-4 w-4" />
              </Link>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      <CartDrawer language="fr" />
    </>
  );
}

function AccountAction() {
  const { user, loading } = useAuth();

  if (loading) return <div aria-hidden="true" className="grid h-10 w-10 place-items-center border border-[#a8742a]/35 bg-white text-[#806b5e]"><UserCircle2 className="h-5 w-5" /></div>;

  if (user) {
    return <UserButton appearance={clerkUserButtonAppearance} />;
  }

  return (
    <SignInButton mode="modal">
      <button type="button" aria-label="Mon compte" className="grid h-10 w-10 place-items-center border border-[#a8742a]/40 bg-transparent text-[#34231a] transition-colors hover:bg-[#ead4af]">
        <UserCircle2 className="h-5 w-5" />
      </button>
    </SignInButton>
  );
}

function CartAction() {
  const { items, openCart, getItemCount } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = mounted ? getItemCount() : 0;

  return (
    <button type="button" onClick={openCart} aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`} className="relative grid h-10 w-10 place-items-center border border-[#a8742a]/40 bg-transparent text-[#34231a] transition-colors hover:bg-[#ead4af]">
      <ShoppingBag className="h-5 w-5" />
      {mounted && items.length > 0 ? (
        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#b47720] px-1 font-poppins text-[9px] font-bold text-white">{count > 99 ? "99+" : count}</span>
      ) : null}
    </button>
  );
}
