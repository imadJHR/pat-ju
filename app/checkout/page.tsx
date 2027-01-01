"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";
import { ArrowLeft, Check, LockKeyhole, ShoppingBag } from "@/components/brand-icons";

import { CheckoutForm } from "@/components/checkout-form";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";

interface OrderData {
  id: string;
}
function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#fffaf2]">
      <div className="pointer-events-none absolute -left-[22vw] top-20 h-[45vw] min-h-80 w-[65vw] rounded-[50%] border border-[#b9812f]/20" />
      <div className="pointer-events-none absolute -right-[25vw] bottom-10 h-[55vw] min-h-96 w-[70vw] rounded-[50%] border border-[#b9812f]/20" />
      <div className="relative">{children}</div>
    </div>
  );
}

export default function CheckoutPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [authWaitExpired, setAuthWaitExpired] = useState(false);
  const { getItemCount } = useCart();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      setAuthWaitExpired(false);
      return;
    }

    const timeout = window.setTimeout(() => setAuthWaitExpired(true), 2500);
    return () => window.clearTimeout(timeout);
  }, [loading]);

  const handleOrderComplete = (data: OrderData) => {
    setOrderData(data);
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push(data);
    localStorage.setItem("orders", JSON.stringify(orders));
  };

  if (loading && !authWaitExpired) {
    return (
      <PageFrame>
        <div className="mx-auto flex min-h-[70dvh] max-w-[1500px] items-center justify-center px-5">
          <div className="h-1 w-32 overflow-hidden bg-[#ead4af]"><div className="h-full w-1/2 animate-pulse bg-[#a66b1f]" /></div>
        </div>
      </PageFrame>
    );
  }

  if (!user || !user.verified) {
    return (
      <PageFrame>
        <main className="mx-auto flex min-h-[calc(100dvh-72px)] w-full max-w-[1500px] items-center px-5 py-14 sm:px-8 lg:px-12">
          <section className="grid w-full max-w-[calc(100vw-40px)] overflow-hidden border border-[#a8742a]/40 bg-[#fffaf2] lg:max-w-none lg:grid-cols-[.82fr_1.18fr]">
            <div className="flex min-h-64 items-center justify-center bg-[#34231a] p-10 text-[#d7a34b] sm:min-h-80">
              <LockKeyhole className="h-24 w-24 stroke-1" />
            </div>
            <div className="p-7 sm:p-12 lg:p-16">
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#a36c23]">Dernière étape</p>
      <h1 className="lj-display-heading mt-4 max-w-3xl text-wrap font-poppins text-[clamp(2.05rem,10vw,5.8rem)] font-extrabold uppercase text-[#34231a]">
                Choisissez comment commander
              </h1>
              <p className="mt-6 max-w-xl font-poppins text-sm leading-6 text-[#70574a]">
                Commandez sur WhatsApp sans compte ou connectez-vous pour utiliser le formulaire en ligne.
              </p>
              {getItemCount() > 0 && <Link href="/checkout/whatsapp" className="mt-6 flex min-h-14 items-center justify-center bg-emerald-800 px-4 text-center font-poppins text-sm font-semibold text-white">Commander sur WhatsApp</Link>}
              <SignInButton mode="modal">
                <button type="button" className="mt-8 min-h-14 bg-[#34231a] px-7 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-[#b47720]">
                  Se connecter
                </button>
              </SignInButton>
              <Link href="/products" className="ml-5 inline-flex items-center gap-2 border-b border-[#34231a] pb-1 font-poppins text-xs font-bold uppercase tracking-[0.08em]">
                <ArrowLeft className="h-4 w-4" />Retour
              </Link>
            </div>
          </section>
        </main>
      </PageFrame>
    );
  }

  if (orderData) {
    return (
      <PageFrame>
        <main className="mx-auto flex min-h-[calc(100dvh-72px)] w-full max-w-[1500px] items-center justify-center px-5 py-14 sm:px-8">
          <section className="w-full max-w-3xl border border-[#a8742a]/40 bg-[#fffaf2] p-7 text-center sm:p-12 lg:p-16">
            <div className="mx-auto grid h-20 w-20 place-items-center bg-[#34231a] text-[#d7a34b]"><Check className="h-9 w-9" /></div>
            <p className="mt-8 font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#a36c23]">Commande confirmée</p>
      <h1 className="lj-display-heading mt-3 font-poppins text-[clamp(3rem,8vw,6rem)] font-extrabold uppercase text-[#34231a]">Merci</h1>
            <p className="mt-6 font-poppins text-sm leading-6 text-[#70574a]">Votre demande a bien été enregistrée. La confirmation continue sur WhatsApp.</p>
            <div className="mx-auto mt-7 max-w-md border-y border-[#a8742a]/30 py-4">
              <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a6547]">Référence</p>
              <p className="mt-2 break-all font-mono text-lg font-bold text-[#b47720]">#{orderData.id}</p>
            </div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="bg-[#34231a] px-7 py-4 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-white">Accueil</Link>
              <Link href="/products" className="border border-[#34231a] px-7 py-4 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-[#34231a]">Continuer mes achats</Link>
            </div>
          </section>
        </main>
      </PageFrame>
    );
  }

  if (getItemCount() === 0) {
    return (
      <PageFrame>
        <main className="mx-auto flex min-h-[calc(100dvh-72px)] w-full max-w-[1500px] items-center justify-center px-5 py-14">
          <section className="max-w-2xl text-center">
            <ShoppingBag className="mx-auto h-20 w-20 stroke-1 text-[#a36c23]" />
      <h1 className="lj-display-heading mt-7 font-poppins text-[clamp(2.8rem,8vw,5.8rem)] font-extrabold uppercase text-[#34231a]">Votre panier est vide</h1>
            <p className="mx-auto mt-6 max-w-lg font-poppins text-sm leading-6 text-[#70574a]">Découvrez nos créations et ajoutez vos pâtisseries préférées avant de finaliser la commande.</p>
            <Link href="/products" className="mt-8 inline-flex min-h-14 items-center bg-[#34231a] px-7 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-white">Voir les produits</Link>
          </section>
        </main>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <header className="border-b border-[#a8742a]/35">
        <div className="mx-auto w-full max-w-[1500px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <Link href="/products" className="inline-flex items-center gap-2 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#77563e] hover:text-[#a66b1f]">
            <ArrowLeft className="h-4 w-4" />Retour aux produits
          </Link>
          <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_.6fr] lg:items-end">
      <h1 className="lj-display-heading font-poppins text-[clamp(2.25rem,5vw,4.5rem)] font-extrabold uppercase text-[#34231a]">
              Finalisez
              <span className="block text-[#b47720]">votre commande</span>
            </h1>
            <p className="max-w-md font-poppins text-sm leading-6 text-[#70574a]">
              Renseignez vos coordonnées puis confirmez. Notre équipe vous contactera sur WhatsApp.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1500px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <CheckoutForm onOrderComplete={handleOrderComplete} />
      </main>
    </PageFrame>
  );
}
