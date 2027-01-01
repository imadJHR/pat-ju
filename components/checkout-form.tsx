"use client";

import { useState } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Banknote, Check, Loader2, MessageCircle, ShoppingBag, Truck } from "@/components/brand-icons";
import * as z from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SHIPPING_CONFIG } from "@/data/business";
import { useCart } from "@/hooks/use-cart";
import { parseCheckoutResponse } from "@/lib/checkout-response";

type Translatable = { fr?: string; en?: string; ar?: string };

export interface CartItem {
  id: string;
  name: string | Translatable;
  image?: string;
  price: number;
  quantity: number;
  unit: "kg" | "piece";
}
interface OrderData {
  id: string;
  items: CartItem[];
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
    country: string;
  };
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: "cod";
  status: "pending";
  createdAt: Date;
}

interface CheckoutFormProps {
  onOrderComplete: (orderData: OrderData) => void;
}

const formSchema = z.object({
  firstName: z.string().min(1, "Ce champ est requis"),
  lastName: z.string().min(1, "Ce champ est requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().regex(/^0[5-7]\d{8}$/, "Format: 0612345678"),
  address: z.string().min(5, "Adresse trop courte"),
  city: z.string().min(1, "Ville requise"),
  postalCode: z.string().min(1, "Code postal requis"),
  notes: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof formSchema>;

const inputClass = "h-12 rounded-none border-[#a8742a]/40 bg-[#fffaf2] px-4 font-poppins text-sm text-[#34231a] shadow-none placeholder:text-[#8b7568] focus-visible:border-[#34231a] focus-visible:ring-0";
const labelClass = "font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#73513a]";
const errorClass = "mt-1 font-poppins text-xs text-red-700";

export function CheckoutForm({ onOrderComplete }: CheckoutFormProps) {
  const [pendingRef, setPendingRef] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, getSubtotal, clearCart } = useCart();
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "", address: "", city: "", postalCode: "", notes: "" },
  });

  const subtotal = getSubtotal();
  const shipping = subtotal >= SHIPPING_CONFIG.freeThreshold ? 0 : SHIPPING_CONFIG.fee;
  const total = subtotal + shipping;

  const getName = (item: CartItem) => {
    if (typeof item.name === "string") return item.name || "Produit";
    return item.name.fr || item.name.en || item.name.ar || "Produit";
  };

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      alert("Votre panier est vide.");
      return;
    }

    if (isProcessing || pendingRef) return;
    const orderId = "ORD-" + Date.now();
    setIsProcessing(true);
    try {
      const orderData: OrderData = {
        id: orderId,
        items: [...items],
        shippingAddress: { ...data, country: "Morocco" },
        subtotal,
        shipping,
        total,
        paymentMethod: "cod",
        status: "pending",
        createdAt: new Date(),
      };

      const response = await fetch("/api/checkout-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, customer: data, items, subtotal, shipping, total, paymentMethod: "cod" }),
      });
      const result = parseCheckoutResponse({
        ok: response.ok,
        status: response.status,
        contentType: response.headers.get("content-type"),
        body: await response.text(),
      });
      if (!result.ok) {
        console.error("Checkout error:", result.kind, result.status);
        if (result.kind === "validation" || result.kind === "auth") alert(result.message);
        else setPendingRef(orderId);
        return;
      }
      if (result.whatsappUrl) window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      onOrderComplete(orderData);
      clearCart();
    } catch {
      setPendingRef(orderId);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5 xl:grid-cols-[1.25fr_.75fr]">
      <div className="border border-[#a8742a]/40 bg-[#fffaf2]">
        <header className="border-b border-[#a8742a]/35 p-5 sm:p-7">
          <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#a36c23]">Informations client</p>
          <h2 className="mt-2 font-poppins text-2xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-3xl">Adresse de livraison</h2>
        </header>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
          <div>
            <Label htmlFor="firstName" className={labelClass}>Prénom *</Label>
            <Input id="firstName" {...register("firstName")} placeholder="Prénom" className={`${inputClass} mt-2`} />
            {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
          </div>
          <div>
            <Label htmlFor="lastName" className={labelClass}>Nom *</Label>
            <Input id="lastName" {...register("lastName")} placeholder="Nom de famille" className={`${inputClass} mt-2`} />
            {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
          </div>
          <div>
            <Label htmlFor="phone" className={labelClass}>Téléphone *</Label>
            <Input id="phone" {...register("phone")} placeholder="0612345678" type="tel" inputMode="tel" className={`${inputClass} mt-2`} />
            {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
          </div>
          <div>
            <Label htmlFor="email" className={labelClass}>Email *</Label>
            <Input id="email" {...register("email")} placeholder="votre@email.com" type="email" className={`${inputClass} mt-2`} />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="address" className={labelClass}>Adresse complète *</Label>
            <Input id="address" {...register("address")} placeholder="N°, rue, quartier..." className={`${inputClass} mt-2`} />
            {errors.address && <p className={errorClass}>{errors.address.message}</p>}
          </div>
          <div>
            <Label htmlFor="city" className={labelClass}>Ville *</Label>
            <Input id="city" {...register("city")} placeholder="Ville" className={`${inputClass} mt-2`} />
            {errors.city && <p className={errorClass}>{errors.city.message}</p>}
          </div>
          <div>
            <Label htmlFor="postalCode" className={labelClass}>Code postal *</Label>
            <Input id="postalCode" {...register("postalCode")} placeholder="Code postal" inputMode="numeric" className={`${inputClass} mt-2`} />
            {errors.postalCode && <p className={errorClass}>{errors.postalCode.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="notes" className={labelClass}>Notes de livraison</Label>
            <Textarea id="notes" {...register("notes")} placeholder="Instructions spéciales..." className="mt-2 min-h-28 resize-none rounded-none border-[#a8742a]/40 bg-[#fffaf2] px-4 py-3 font-poppins text-sm shadow-none focus-visible:border-[#34231a] focus-visible:ring-0" />
          </div>
        </div>

        <div className="border-t border-[#a8742a]/35 p-5 sm:p-7">
          <div className="flex items-start gap-4 border border-[#a8742a]/40 bg-[#f3e3c8] p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#34231a] text-white"><Check className="h-4 w-4" /></span>
            <div>
              <h3 className="font-poppins text-sm font-bold text-[#34231a]">Paiement à la livraison</h3>
              <p className="mt-1 font-poppins text-xs leading-5 text-[#70574a]">Payez votre commande en espèces au moment de la réception.</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="h-fit border border-[#a8742a]/40 bg-[#34231a] text-[#fffaf2] xl:sticky xl:top-24">
        <header className="border-b border-[#d7a34b]/30 p-5 sm:p-7">
          <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#d7a34b]">Votre commande</p>
          <h2 className="mt-2 font-poppins text-2xl font-extrabold uppercase tracking-[-0.04em]">Résumé</h2>
        </header>

        <div className="max-h-[320px] divide-y divide-[#d7a34b]/25 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-[64px_1fr_auto] items-center gap-3 p-4 sm:p-5">
              <div className="relative h-16 w-16 overflow-hidden bg-white">
                <Image src={item.image || "/placeholder.svg"} alt={getName(item)} fill className="object-cover" sizes="64px" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-poppins text-xs font-bold">{getName(item)}</h3>
                <p className="mt-1 font-poppins text-[10px] text-white/60">{item.quantity} {item.unit === "piece" ? "pc" : "kg"} × {item.price} MAD</p>
              </div>
              <strong className="font-poppins text-xs text-[#d7a34b]">{(item.price * item.quantity).toFixed(0)} MAD</strong>
            </div>
          ))}
        </div>

        <div className="space-y-3 border-t border-[#d7a34b]/30 p-5 font-poppins text-sm sm:p-7">
          <div className="flex justify-between text-white/70"><span>Sous-total</span><strong className="text-white">{subtotal.toFixed(0)} MAD</strong></div>
          <div className="flex justify-between text-white/70"><span>Livraison</span><strong className="text-white">{shipping === 0 ? "Gratuit" : `${shipping} MAD`}</strong></div>
          {subtotal < SHIPPING_CONFIG.freeThreshold && (
            <p className="border border-[#d7a34b]/30 px-3 py-2 text-center text-[10px] leading-5 text-[#e5c98f]">
              +{(SHIPPING_CONFIG.freeThreshold - subtotal).toFixed(0)} MAD pour la livraison gratuite
            </p>
          )}
          <div className="flex items-end justify-between border-t border-[#d7a34b]/30 pt-4">
            <span className="text-xs font-bold uppercase tracking-[0.12em]">Total</span>
            <strong className="text-3xl font-extrabold text-[#d7a34b]">{total.toFixed(0)} MAD</strong>
          </div>

          <div className="flex gap-3 border border-white/15 p-3 text-[10px] leading-5 text-white/70">
            <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d7a34b]" />
            Confirmation via WhatsApp après validation de la commande.
          </div>

          {pendingRef && <p role="alert" className="border border-[#d7a34b] p-3 text-sm text-white">Envoi non confirmé ({pendingRef}). Vérifiez avec notre équipe sur WhatsApp avant de recommander.</p>}
          {!isProcessing && <a href={"/checkout/whatsapp" + (pendingRef ? "#" + pendingRef : "")} className="flex min-h-12 items-center justify-center bg-emerald-800 px-3 text-center text-sm font-semibold text-white">{pendingRef ? "Vérifier sur WhatsApp" : "Commander sur WhatsApp"}</a>}
          <button type="submit" disabled={!!pendingRef || isProcessing || items.length === 0} className="flex min-h-14 w-full items-center justify-center gap-3 bg-[#d7a34b] px-4 font-poppins text-xs font-bold uppercase tracking-[0.1em] text-[#34231a] transition-colors hover:bg-[#efd49b] disabled:cursor-not-allowed disabled:opacity-50">
            {isProcessing ? <><Loader2 className="h-4 w-4 animate-pulse" />Traitement...</> : <><ShoppingBag className="h-4 w-4" />Confirmer la commande</>}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <span className="flex items-center justify-center gap-2 border border-white/15 py-2 text-[10px]"><Truck className="h-3.5 w-3.5 text-[#d7a34b]" />Livraison</span>
            <span className="flex items-center justify-center gap-2 border border-white/15 px-2 py-2 text-center text-[10px]"><Banknote className="h-3.5 w-3.5 shrink-0 text-[#d7a34b]" />Paiement à la livraison</span>
          </div>
        </div>
      </aside>
    </form>
  );
}
