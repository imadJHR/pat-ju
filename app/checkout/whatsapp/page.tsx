"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BUSINESS_INFO } from "@/data/business";
import { useCart } from "@/hooks/use-cart";
import { draftOrder, localSlot, orderChat } from "@/lib/checkout-draft";

export default function WhatsAppCheckout() {
  const items = useCart(state => state.items);
  const [mode, setMode] = useState("delivery");
  const [slot, setSlot] = useState("");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<ReturnType<typeof draftOrder> & { items: typeof items }>();
  useEffect(() => {
    const previous = window.location.hash.slice(1);
    const day = localSlot(new Date()).slice(0, 10).replaceAll("-", "");
    setReference(/^ORD-\d{13}$/.test(previous) ? previous : "LJ-" + day + "-" + crypto.randomUUID().slice(0, 6).toUpperCase());
  }, []);
  if (!reference) return <main aria-busy="true" className="min-h-screen" />;
  const draft = preview?.items === items ? preview : undefined;
  const field = "mt-2 block min-h-12 w-full min-w-0 border border-[#a8742a]/40 bg-white px-3 text-base";
  const action = "flex min-h-14 w-full items-center justify-center bg-[#34231a] px-4 text-center font-semibold text-white";
  return (
    <main className="min-h-dvh bg-[#fffaf2] px-5 py-16 font-poppins text-[#34231a]">
      <section className="mx-auto max-w-xl space-y-5">
        <Link href="/products" className="text-sm underline">Retour aux produits</Link>
        <h1 className="text-3xl font-bold">Commander sur WhatsApp</h1>
        {!items.length ? <p>Votre panier est vide.</p> : <>
          <p className="text-sm">Sans compte. Vérifiez votre demande puis envoyez-la dans WhatsApp. Notre équipe confirmera le montant et le créneau.</p>
          {reference.startsWith("ORD-") && <p role="status">Demande précédente {reference} en attente de vérification. Signalez tout changement de panier.</p>}
          <form className="space-y-4" onChange={() => { setPreview(undefined); setError(""); }}
            onSubmit={event => {
              event.preventDefault();
              try {
                setPreview({ ...draftOrder(items, mode, slot, reference, new Date()), items });
                setError("");
              } catch (failure) {
                setPreview(undefined);
                setError(failure instanceof Error ? failure.message : "Vérifiez le panier.");
              }
            }}>
            <label className="block">Livraison ou retrait
              <select className={field} value={mode} onChange={event => setMode(event.target.value)}>
                <option value="delivery">Livraison à domicile</option>
                {BUSINESS_INFO.locations.map(shop => <option key={shop.number} value={shop.number}>Retrait • {shop.address}</option>)}
              </select>
            </label>
            <label className="block">Date et heure souhaitées au Maroc
              <input className={field} type="datetime-local" required min={localSlot(new Date())} value={slot} onChange={event => setSlot(event.target.value)} />
            </label>
            {error && <p role="alert" className="text-red-800">{error}</p>}
            {!draft && <button className={action} type="submit">Vérifier ma demande</button>}
          </form>
          {draft && <div className="space-y-4" aria-live="polite">
            <p className="whitespace-pre-wrap break-words border border-[#a8742a]/40 bg-white p-5 text-sm leading-7">{draft.message}</p>
            {!draft.link && <label className="block">Panier volumineux. Copiez ce texte et collez-le dans WhatsApp.
              <textarea className={field} readOnly value={draft.message} onFocus={event => event.target.select()} />
            </label>}
            <p className="text-sm">Ajoutez votre nom{mode === "delivery" ? " et votre adresse" : ""} dans la discussion avant d’envoyer. Votre panier reste disponible.</p>
            <a className={action + " bg-emerald-800"} target="_blank" rel="noopener noreferrer" href={draft.link ?? orderChat}>Ouvrir WhatsApp</a>
          </div>}
        </>}
      </section>
    </main>
  );
}
