"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CustomerFields } from "@/components/customer-fields";
import { useCart } from "@/hooks/use-cart";
import { customerDetails, draftOrder, localSlot, orderChat } from "@/lib/checkout-draft";

export default function WhatsAppCheckout() {
  const items = useCart(state => state.items);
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
                const now = new Date();
                const client = customerDetails(new FormData(event.currentTarget), now);
                setPreview({ ...draftOrder(items, client.mode, client.slot, reference, now, client.lines), items });
                setError("");
              } catch (failure) {
                setPreview(undefined);
                setError(failure instanceof Error ? failure.message : "Vérifiez le panier.");
              }
            }}>
            <CustomerFields />
            {error && <p role="alert" className="text-red-800">{error}</p>}
            {!draft && <button className={action} type="submit">Vérifier ma demande</button>}
          </form>
          {draft && <div className="space-y-4" aria-live="polite">
            <p className="whitespace-pre-wrap break-words border border-[#a8742a]/40 bg-white p-5 text-sm leading-7">{draft.message}</p>
            {!draft.link && <label className="block">Panier volumineux. Copiez ce texte et collez-le dans WhatsApp.
              <textarea className={field} readOnly value={draft.message} onFocus={event => event.target.select()} />
            </label>}
            <p className="text-sm">Votre panier reste disponible.</p>
            <a className={action + " bg-emerald-800"} href={orderChat} target="_blank" rel="noopener noreferrer"
                onClick={event => {
                  const anchor = event.currentTarget;
                  anchor.href = draft.link ?? orderChat;
                  setTimeout(() => { anchor.href = orderChat; }, 0);
                }}>Ouvrir WhatsApp</a>
          </div>}
        </>}
      </section>
    </main>
  );
}
