"use client";

import { BUSINESS_INFO } from "@/data/business";
import { localSlot } from "@/lib/checkout-draft";
import { useState } from "react";

const field = "mt-2 block min-h-12 w-full min-w-0 rounded-none border border-[#a8742a]/40 bg-white px-3 text-base text-[#34231a] focus:outline-[#a8742a]";

export function CustomerFields({ cake = false }: { cake?: boolean }) {
  const [mode, setMode] = useState("delivery");
  return (
    <fieldset className="min-w-0 space-y-4 text-sm text-[#34231a]">
      <legend className="text-lg font-bold">Vos coordonnées</legend>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Prénom
          <input className={field} name="firstName" autoComplete="given-name" required maxLength={60} />
        </label>
        <label>Nom
          <input className={field} name="lastName" autoComplete="family-name" required maxLength={60} />
        </label>
      </div>
      <label className="block">Téléphone
        <input className={field} type="tel" name="phone" autoComplete="tel" dir="ltr" placeholder="06 12 34 56 78 ou +212 6 12 34 56 78" required maxLength={24} />
      </label>
      <label className="block">Livraison ou retrait
        <select className={field} name="mode" value={mode} onChange={event => setMode(event.target.value)}>
          <option value="delivery">Livraison à domicile</option>
          {BUSINESS_INFO.locations.map(shop => <option key={shop.number} value={shop.number}>Retrait • {shop.address}</option>)}
        </select>
      </label>
      {mode === "delivery" ? <>
        <label className="block">Ville
          <input className={field} name="city" autoComplete="address-level2" required maxLength={80} />
        </label>
        <label className="block">Adresse de livraison
          <textarea className={field + " py-3"} name="address" autoComplete="street-address" required maxLength={240} rows={2} placeholder="Rue, numéro, quartier et appartement" />
        </label>
      </> : <p>{BUSINESS_INFO.locations.find(shop => shop.number === mode)?.address}</p>}
      <label className="block">Date et heure souhaitées au Maroc
        <input className={field} name="slot" type="datetime-local" required min={localSlot(new Date())} />
      </label>
      {!cake && <label className="block">Notes (facultatif)
        <textarea className={field + " py-3"} name="notes" rows={2} maxLength={300} placeholder="Une précision pour l’équipe ?" />
      </label>}
      <p className="text-xs leading-5 text-[#70574a]">Vérifiez le récapitulatif avant de continuer. En ouvrant WhatsApp, vous lui transmettez le texte et vos coordonnées. Envoyez ensuite le message pour que la pâtisserie reçoive votre demande.</p>
    </fieldset>
  );
}
