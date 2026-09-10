"use client";

import type React from "react";
import { useState } from "react";
import { BUSINESS_INFO } from "@/data/business";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  MessageSquarePlus,
} from "lucide-react";

/* -------------------------------------------
   Helper Components
-------------------------------------------- */

const InfoItem = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) => (
  <div
    className="
      group relative overflow-hidden rounded-3xl border border-[#cbad8c]/20
      bg-white/80 p-4 shadow-sm backdrop-blur-xl transition-all duration-300
      hover:-translate-y-1 hover:border-[#cbad8c]/40 hover:bg-white hover:shadow-xl
      sm:p-5
    "
  >
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/50 to-transparent" />

    <div className="flex items-start gap-4">
      <div
        className="
          flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full
          border border-[#cbad8c]/25 bg-gradient-to-br from-white to-[#f7efe4]
          text-[#cbad8c] shadow-sm transition-all duration-300
          group-hover:scale-105 group-hover:shadow-md
          sm:h-14 sm:w-14
        "
      >
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>

      <div className="min-w-0">
        <h3 className="font-playfair text-lg font-semibold text-neutral-950 sm:text-xl">
          {title}
        </h3>

        <div className="mt-1 font-poppins text-sm leading-6 text-neutral-600 sm:text-base">
          {children}
        </div>
      </div>
    </div>
  </div>
);

const FormStatusMessage = ({
  title,
  description,
  onReset,
}: {
  title: string;
  description: string;
  onReset: () => void;
}) => (
  <div className="flex min-h-[420px] flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[520px] sm:px-8">
    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-green-500/15 bg-green-50 shadow-sm sm:h-28 sm:w-28">
      <CheckCircle2 className="h-12 w-12 text-green-500 sm:h-14 sm:w-14" />
    </div>

    <h3 className="font-playfair text-2xl font-semibold text-neutral-950 sm:text-3xl">
      {title}
    </h3>

    <p className="mt-3 max-w-md font-poppins text-sm leading-6 text-neutral-600 sm:text-base">
      {description}
    </p>

    <Button
      onClick={onReset}
      variant="outline"
      className="
        group mt-8 h-12 rounded-full border-[#cbad8c]/30 bg-white px-6
        font-poppins text-sm font-semibold text-[#b89968] shadow-sm
        transition-all duration-300 hover:scale-[1.02] hover:border-[#cbad8c]/50
        hover:bg-[#cbad8c]/5 hover:text-[#b89968] hover:shadow-md
      "
    >
      <MessageSquarePlus className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
      Envoyer un autre message
    </Button>
  </div>
);

/* -------------------------------------------
   Main Component (FR-Only)
-------------------------------------------- */

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success"
  >("idle");

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setSubmissionStatus("idle");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus("submitting");

    setTimeout(() => {
      setSubmissionStatus("success");
    }, 1500);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const inputClassName =
    "h-12 rounded-2xl border-[#cbad8c]/20 bg-white/80 px-4 font-poppins text-sm shadow-sm transition-all duration-300 placeholder:text-neutral-400 focus-visible:border-[#cbad8c]/50 focus-visible:ring-[#cbad8c]/25";

  const textareaClassName =
    "min-h-[160px] rounded-2xl border-[#cbad8c]/20 bg-white/80 px-4 py-3 font-poppins text-sm shadow-sm transition-all duration-300 placeholder:text-neutral-400 focus-visible:border-[#cbad8c]/50 focus-visible:ring-[#cbad8c]/25 sm:min-h-[190px]";

  const labelClassName = "font-poppins text-sm font-medium text-neutral-800";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fbf7f1]">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 right-[-90px] h-80 w-80 rounded-full bg-[#cbad8c]/20 blur-3xl" />
        <div className="absolute left-[-120px] top-[420px] h-96 w-96 rounded-full bg-[#b89968]/15 blur-3xl" />
        <div className="absolute bottom-[-180px] right-1/4 h-96 w-96 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(203,173,140,0.12),transparent_32%,rgba(184,153,104,0.08))]" />
      </div>

      {/* Header */}
      <header className="relative px-4 py-16 text-center sm:py-20 md:py-24 lg:py-28">
        <div className="container mx-auto">
          <div className="mx-auto max-w-4xl">
            <div className="mb-5 inline-flex rounded-full border border-[#cbad8c]/20 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-xl">
              <span className="font-poppins text-xs font-semibold uppercase tracking-[0.22em] text-[#b89968] sm:text-sm">
                Pâtisserie Les Jumeaux
              </span>
            </div>

            <h1 className="font-great-vibes text-5xl font-normal text-[#cbad8c] sm:text-6xl md:text-7xl lg:text-8xl">
              Contactez-Nous
            </h1>

            <p className="mx-auto mt-5 max-w-2xl font-playfair text-lg leading-8 text-neutral-600 sm:text-xl md:text-2xl">
              Nous aimerions avoir de vos nouvelles. Envoyez-nous un message et
              nous vous répondrons dès que possible.
            </p>
          </div>
        </div>
      </header>

      <main className="relative container mx-auto px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        {/* Info Section */}
        <section className="mb-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mb-16 lg:grid-cols-4 lg:gap-6">
          <InfoItem icon={MapPin} title="Adresse">
            <p>
              {BUSINESS_INFO.contact.address}
            </p>
          </InfoItem>

          <InfoItem icon={Phone} title="Téléphone">
            <a
              href={`tel:${BUSINESS_INFO.contact.phone2.replace(/\s/g, "")}`}
              className="transition-colors duration-300 hover:text-[#cbad8c]"
            >
              {BUSINESS_INFO.contact.phone2}
            </a>
          </InfoItem>

          <InfoItem icon={Phone} title="Téléphone">
            <a
              href={`tel:${BUSINESS_INFO.contact.phone.replace(/\s/g, "")}`}
              className="transition-colors duration-300 hover:text-[#cbad8c]"
            >
              {BUSINESS_INFO.contact.phone}
            </a>
          </InfoItem>

          <InfoItem icon={Mail} title="Email">
            <a
              href={`mailto:${BUSINESS_INFO.contact.email}`}
              className="break-all transition-colors duration-300 hover:text-[#cbad8c]"
            >
              {BUSINESS_INFO.contact.email}
            </a>
          </InfoItem>
        </section>

        <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-10 xl:gap-12">
          {/* Contact Form */}
          <Card
            className="
              relative overflow-hidden rounded-[2rem] border-[#cbad8c]/20
              bg-white/85 shadow-xl backdrop-blur-xl lg:col-span-3
            "
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/60 to-transparent" />

            <CardHeader className="border-b border-[#cbad8c]/15 bg-gradient-to-r from-[#cbad8c]/8 via-white/40 to-transparent px-5 py-5 sm:px-7 sm:py-6">
              <CardTitle className="font-playfair text-2xl font-semibold text-neutral-950 sm:text-3xl md:text-4xl">
                Laissez-nous un Message
              </CardTitle>

              <p className="mt-2 font-poppins text-sm leading-6 text-neutral-600 sm:text-base">
                Remplissez le formulaire ci-dessous, notre équipe vous répondra
                rapidement.
              </p>
            </CardHeader>

            <CardContent className="min-h-[540px] px-5 py-6 sm:min-h-[620px] sm:px-7 sm:py-7">
              {submissionStatus === "success" ? (
                <FormStatusMessage
                  title="Message Envoyé !"
                  description="Merci de nous avoir contactés. Nous reviendrons vers vous très prochainement."
                  onReset={resetForm}
                />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Name / Email */}
                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className={labelClassName}>
                        Nom Complet
                      </Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="ex: Fatima Zahra"
                        className={inputClassName}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className={labelClassName}>
                        Adresse Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="ex: f.zahra@example.com"
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  {/* Phone / Subject */}
                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className={labelClassName}>
                        Numéro de Téléphone
                        <span className="ml-1 font-normal text-neutral-400">
                          (Optionnel)
                        </span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="ex: +212 600 123456"
                        className={inputClassName}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className={labelClassName}>
                        Sujet
                      </Label>
                      <Input
                        id="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Question sur une commande"
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message" className={labelClassName}>
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Dites-nous comment nous pouvons vous aider..."
                      className={textareaClassName}
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    size="lg"
                    className="
                      group h-13 w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968]
                      py-6 font-poppins text-base font-bold text-white shadow-lg
                      transition-all duration-300 hover:scale-[1.01] hover:shadow-xl
                      focus-visible:ring-2 focus-visible:ring-[#cbad8c] focus-visible:ring-offset-2
                      disabled:cursor-not-allowed disabled:opacity-70
                      sm:text-lg
                    "
                    disabled={submissionStatus === "submitting"}
                  >
                    {submissionStatus === "submitting" ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        Envoyer le Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Map & Opening Hours */}
          <div className="space-y-6 lg:col-span-2 lg:space-y-8">
            <Card
              className="
                overflow-hidden rounded-[2rem] border-[#cbad8c]/20
                bg-white/85 shadow-xl backdrop-blur-xl
              "
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/3]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.032609598285!2d-7.619024984796358!3d33.5786196807374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2ed4a9b695b%3A0x5a7d3a0e6b5f4c5e!2sPlace%20Mohammed%20V!5e0!3m2!1sen!2sma!4v1663412345678"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation de notre boutique à Casablanca"
                  className="h-full w-full"
                />
              </div>
            </Card>

            <Card
              className="
                relative overflow-hidden rounded-[2rem] border-[#cbad8c]/20
                bg-white/85 shadow-xl backdrop-blur-xl
              "
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/60 to-transparent" />

              <CardHeader className="border-b border-[#cbad8c]/15 bg-gradient-to-r from-[#cbad8c]/8 via-white/40 to-transparent px-5 py-5 sm:px-6">
                <CardTitle className="flex items-center gap-3 font-playfair text-2xl font-semibold text-neutral-950">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-gradient-to-br from-white to-[#f7efe4] shadow-sm">
                    <Clock className="h-5 w-5 text-[#cbad8c]" />
                  </span>
                  Heures d&apos;Ouverture
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-3 px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 px-4 py-3 font-poppins">
                  <p className="text-sm text-neutral-600 sm:text-base">
                    Lundi - Vendredi
                  </p>
                  <p className="text-sm font-semibold text-neutral-950 sm:text-base">
                    {BUSINESS_INFO.openingHours.weekdays}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 px-4 py-3 font-poppins">
                  <p className="text-sm text-neutral-600 sm:text-base">
                    Samedi
                  </p>
                  <p className="text-sm font-semibold text-neutral-950 sm:text-base">
                    {BUSINESS_INFO.openingHours.saturday}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 px-4 py-3 font-poppins">
                  <p className="text-sm text-neutral-600 sm:text-base">
                    Dimanche
                  </p>
                  <p className="text-sm font-semibold text-neutral-950 sm:text-base">
                    {BUSINESS_INFO.openingHours.sunday}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card
              className="
                rounded-[2rem] border-[#cbad8c]/20 bg-gradient-to-br
                from-[#cbad8c] to-[#b89968] p-5 text-white shadow-xl
              "
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md">
                  <Phone className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-playfair text-xl font-semibold">
                    Besoin d&apos;une réponse rapide ?
                  </h3>
                  <p className="mt-2 font-poppins text-sm leading-6 text-white/85">
                    Appelez-nous directement pour toute commande urgente ou
                    demande spéciale.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
