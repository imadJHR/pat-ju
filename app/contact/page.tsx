"use client";

import type React from "react";
import { useState } from "react";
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
  <div className="flex items-start gap-4 p-4 rounded-lg transition-colors hover:bg-amber-50/50">
    <div className="flex-shrink-0 w-12 h-12 bg-[#d4b05d]/10 text-[#d4b05d] rounded-full flex items-center justify-center">
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <h3 className="text-lg font-semibold font-playfair">{title}</h3>
      <div className="text-muted-foreground">{children}</div>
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
  <div className="flex flex-col items-center justify-center text-center p-8 h-full">
    <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
    <h3 className="text-2xl font-playfair font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground mb-6">{description}</p>
    <Button onClick={onReset} variant="outline" className="group">
      <MessageSquarePlus className="h-4 w-4 mr-2 transition-transform group-hover:rotate-12" />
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

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-50/50 via-stone-50 to-amber-50/50 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-great-vibes text-5xl md:text-7xl text-[#d4b05d] mb-4">
            Contactez-Nous
          </h1>
          <p className="font-playfair text-xl text-muted-foreground max-w-2xl mx-auto">
            Nous aimerions avoir de vos nouvelles. Envoyez-nous un message et
            nous vous répondrons dès que possible.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 sm:py-24">
        {/* Info Section */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <InfoItem icon={MapPin} title="Adresse">
            <p>
             Lot. Elfath 2 - N° 115 - Florida Sidi Maarouf,
              <br />
              Casablanca, Maroc
            </p>
          </InfoItem>

          <InfoItem icon={Phone} title="Téléphone">
            <a
              href="tel:+212522581023"
              className="hover:text-[#d4b05d] transition-colors"
            >
              +212 522 581 023
            </a>
          </InfoItem>
          <InfoItem icon={Phone} title="Téléphone">
            <a
              href="tel:+212607062207"
              className="hover:text-[#d4b05d] transition-colors"
            >
              +212 607 062 207
            </a>
          </InfoItem>

          <InfoItem icon={Mail} title="Email">
            <a
              href="mailto:contact@patisseriemarocaine.ma"
              className="hover:text-[#d4b05d] transition-colors"
            >
              csaidoussaid@gmail.com
            </a>
          </InfoItem>
        </section>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Form */}
          <Card className="lg:col-span-3 shadow-lg border-stone-200">
            <CardHeader>
              <CardTitle className="font-playfair text-3xl">
                Laissez-nous un Message
              </CardTitle>
            </CardHeader>

            <CardContent className="min-h-[600px]">
              {submissionStatus === "success" ? (
                <FormStatusMessage
                  title="Message Envoyé !"
                  description="Merci de nous avoir contactés. Nous reviendrons vers vous très prochainement."
                  onReset={resetForm}
                />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name / Email */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom Complet</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="ex: Fatima Zahra"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Adresse Email</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="ex: f.zahra@example.com"
                      />
                    </div>
                  </div>

                  {/* Phone / Subject */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Numéro de Téléphone (Optionnel)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="ex: +212 600 123456"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet</Label>
                      <Input
                        id="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Question sur une commande"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Dites-nous comment nous pouvons vous aider..."
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#d4b05d] hover:bg-[#d4b05d]/90 text-lg group"
                    disabled={submissionStatus === "submitting"}
                  >
                    {submissionStatus === "submitting" ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform" />
                        Envoyer le Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Map & Opening Hours */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="overflow-hidden shadow-lg border-stone-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3324.032609598285!2d-7.619024984796358!3d33.5786196807374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2ed4a9b695b%3A0x5a7d3a0e6b5f4c5e!2sPlace%20Mohammed%20V!5e0!3m2!1sen!2sma!4v1663412345678"
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation de notre boutique à Casablanca"
              ></iframe>
            </Card>

            <Card className="shadow-lg border-stone-200">
              <CardHeader>
                <CardTitle className="font-playfair text-2xl flex items-center gap-3">
                  <Clock className="h-6 w-6 text-[#d4b05d]" /> Heures d&apos;Ouverture
                </CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground space-y-2">
                <div className="flex justify-between border-b pb-2">
                  <p>Lundi - Vendredi</p>
                  <p className="font-medium text-foreground">8:00 - 20:00</p>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <p>Samedi</p>
                  <p className="font-medium text-foreground">9:00 - 21:00</p>
                </div>
                <div className="flex justify-between">
                  <p>Dimanche</p>
                  <p className="font-medium text-foreground">10:00 - 18:00</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}