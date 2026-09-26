"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, FileText, Loader2, Upload, X } from "@/components/brand-icons";
import { MAX_CV_BYTES, RECRUITMENT_AVAILABILITY, RECRUITMENT_EMAIL, RECRUITMENT_EXPERIENCE, RECRUITMENT_ROLES } from "@/lib/recruitment-options";

const input = "min-h-12 w-full rounded-none border border-[#b9812f]/40 bg-[#fffaf2] px-4 py-3 text-base text-[#34231a] outline-none transition-colors placeholder:text-[#927b6c] focus:border-[#34231a] focus:ring-1 focus:ring-[#34231a] disabled:opacity-60";
function Field({ name, label, children }: { name: string; label: string; children: ReactNode }) {
  return <div className="min-w-0 space-y-2"><label htmlFor={name} className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#704717]">{label} <span aria-hidden="true">*</span></label>{children}</div>;
}

export default function RecruitmentForm() {
  const [cv, setCv] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [fileError, setFileError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);

  function chooseFile(file?: File) {
    setFileError("");
    setCv(null);
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== "application/pdf")) {
      setFileError("Choisissez un CV au format PDF.");
    } else if (file.size === 0 || file.size > MAX_CV_BYTES) {
      setFileError("Choisissez un PDF non vide de 3 Mo maximum.");
    } else setCv(file);
    if (fileInput.current) fileInput.current.value = "";
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (!cv) {
      setFileError("Joignez votre CV pour envoyer votre candidature.");
      fileInput.current?.focus();
      return;
    }
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("cv", cv);
    setError("");
    setBusy(true);
    submitting.current = true;
    try {
      const response = await fetch("/api/recruitment", { method: "POST", body: data, signal: AbortSignal.timeout(55000) });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success || !result.reference) {
        throw new Error(response.status === 413 ? "Le CV doit peser au maximum 3 Mo." : result?.error || "L’envoi n’a pas pu être confirmé. Veuillez nous contacter par email.");
      }
      setReference(result.reference);
      setCv(null);
      form.reset();
      requestAnimationFrame(() => status.current?.focus());
    } catch (cause) {
      setError(cause instanceof Error && cause.name !== "TimeoutError" && cause.name !== "TypeError" ? cause.message : `L’envoi n’a pas pu être confirmé. Contactez ${RECRUITMENT_EMAIL} en cas de doute.`);
      requestAnimationFrame(() => status.current?.focus());
    } finally {
      setBusy(false);
      submitting.current = false;
    }
  }

  if (reference) return (
    <div ref={status} tabIndex={-1} role="status" className="flex min-h-[600px] flex-col justify-center p-6 outline-none sm:p-12">
      <span className="mb-8 grid h-16 w-16 place-items-center border border-[#b9812f]/40 text-[#94621c]"><Check size={28} /></span>
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94621c]">Merci pour votre confiance</p>
      <h3 className="mt-4 text-3xl font-extrabold uppercase tracking-[-0.04em] sm:text-5xl">Candidature envoyée.</h3>
      <p className="mt-5 max-w-lg text-sm leading-7 text-[#735c4d]">Votre candidature et votre CV ont été transmis à notre équipe recrutement. Si votre profil correspond à un besoin, nous vous contacterons aux coordonnées indiquées.</p>
      <p className="mt-6 break-all border-y border-[#b9812f]/30 py-4 text-xs text-[#735c4d]">Référence de votre candidature : {reference}</p>
      <Link href="/" className="mt-8 inline-flex items-center gap-4 self-start border-b border-[#34231a] pb-2 text-xs font-bold uppercase tracking-wider">Retour à l’accueil <ArrowUpRight size={16} /></Link>
    </div>
  );

  return (
    <form onSubmit={submit} className="p-5 sm:p-10 lg:p-12" aria-busy={busy}>
      <p className="mb-8 text-xs text-[#735c4d]">Les champs marqués d’un * sont obligatoires. Aucun compte n’est nécessaire.</p>
      <fieldset disabled={busy} className="min-w-0 space-y-6">
        <legend className="mb-6 flex w-full items-center gap-3 border-b border-[#b9812f]/30 pb-4 text-lg font-bold"><span className="text-xs text-[#94621c]">01</span> Vos coordonnées</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field name="fullName" label="Nom complet"><input id="fullName" name="fullName" autoComplete="name" required minLength={2} maxLength={100} placeholder="Votre prénom et votre nom" className={input} /></Field>
          <Field name="city" label="Ville de résidence"><input id="city" name="city" autoComplete="address-level2" required minLength={2} maxLength={100} placeholder="Ex. Casablanca" className={input} /></Field>
          <Field name="email" label="Adresse email"><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="vous@exemple.com" className={input} /></Field>
          <Field name="phone" label="Téléphone"><input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={8} maxLength={30} pattern="\+?[0-9\s\(\).\-]+" placeholder="Ex. +212 6 00 00 00 00" className={input} /></Field>
        </div>
      </fieldset>
      <fieldset disabled={busy} className="mt-10 min-w-0 space-y-6">
        <legend className="mb-6 flex w-full items-center gap-3 border-b border-[#b9812f]/30 pb-4 text-lg font-bold"><span className="text-xs text-[#94621c]">02</span> Votre projet professionnel</legend>
        <Field name="role" label="Domaine souhaité"><select id="role" name="role" required defaultValue="" className={input}><option value="" disabled>Choisissez votre domaine</option>{RECRUITMENT_ROLES.map(value => <option key={value}>{value}</option>)}</select></Field>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field name="experience" label="Expérience dans ce domaine"><select id="experience" name="experience" required defaultValue="" className={input}><option value="" disabled>Votre expérience</option>{RECRUITMENT_EXPERIENCE.map(value => <option key={value}>{value}</option>)}</select></Field>
          <Field name="availability" label="Disponibilité"><select id="availability" name="availability" required defaultValue="" className={input}><option value="" disabled>Votre disponibilité</option>{RECRUITMENT_AVAILABILITY.map(value => <option key={value}>{value}</option>)}</select></Field>
        </div>
        <div className="space-y-2"><label htmlFor="message" className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#704717]">Quelques mots sur vous <span className="font-normal normal-case tracking-normal">(facultatif)</span></label><textarea id="message" name="message" rows={4} maxLength={2000} placeholder="Votre parcours, vos compétences, ce qui vous donne envie de rejoindre Les Jumeaux…" className={`${input} resize-y`} /><p className="text-xs text-[#735c4d]">2 000 caractères maximum.</p></div>
      </fieldset>
      <fieldset disabled={busy} className="mt-10 min-w-0">
        <legend className="mb-6 flex w-full items-center gap-3 border-b border-[#b9812f]/30 pb-4 text-lg font-bold"><span className="text-xs text-[#94621c]">03</span> Votre CV</legend>
        <div onDragOver={event => { event.preventDefault(); if (!busy) setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={event => { event.preventDefault(); setDragging(false); if (!busy) chooseFile(event.dataTransfer.files[0]); }} className={`relative border border-dashed p-6 text-center sm:p-8 ${dragging ? "border-[#34231a] bg-[#ead4af]/60" : "border-[#b9812f]/60 bg-[#fffaf2]"}`}>
          <Upload className="mx-auto mb-4 text-[#94621c]" size={25} aria-hidden="true" />
          <label htmlFor="cv" className="cursor-pointer text-sm font-semibold before:absolute before:inset-0">Choisir votre CV <span aria-hidden="true">*</span></label>
          <input ref={fileInput} type="file" id="cv" accept=".pdf,application/pdf" onChange={event => chooseFile(event.target.files?.[0])} aria-describedby="cv-help cv-error" aria-invalid={!!fileError} className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#34231a]" />
          <p id="cv-help" className="mt-2 text-xs leading-6 text-[#735c4d]">ou glissez-le ici · PDF uniquement · 3 Mo maximum</p>
        </div>
        {cv && <div className="mt-3 flex items-center gap-3 border border-[#b9812f]/30 bg-[#fffaf2] p-4 text-sm"><FileText size={20} className="shrink-0 text-[#94621c]" /><span className="min-w-0 flex-1 break-all">{cv.name}<span className="block text-xs text-[#735c4d]">{(cv.size / 1024).toFixed(0)} Ko · Prêt à envoyer</span></span><button type="button" onClick={() => chooseFile()} aria-label="Retirer le CV" className="grid h-10 w-10 shrink-0 place-items-center border border-[#b9812f]/30"><X size={16} /></button></div>}
        <p id="cv-error" role="alert" className="mt-2 text-sm text-red-800">{fileError}</p>
        <div className="hidden" aria-hidden="true"><label htmlFor="website">Site web</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <label className="mt-7 flex cursor-pointer items-start gap-3 text-xs leading-6 text-[#735c4d]"><input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#34231a]" /><span>J’accepte que Les Jumeaux utilise mes coordonnées et mon CV pour étudier ma candidature et me contacter à ce sujet. *</span></label>
        <p className="mt-3 text-xs leading-6 text-[#735c4d]">Vos informations sont envoyées à l’équipe recrutement. Pour toute demande concernant votre candidature ou la suppression de vos données, écrivez à <a href={`mailto:${RECRUITMENT_EMAIL}`} className="break-all underline underline-offset-4">{RECRUITMENT_EMAIL}</a>. N’incluez pas de pièce d’identité ou de données bancaires dans votre CV.</p>
        {error && <div ref={status} tabIndex={-1} role="alert" className="mt-6 border border-red-800/30 bg-red-50 p-4 text-sm leading-6 text-red-900 outline-none">{error}</div>}
      <button type="submit" disabled={busy} className="mt-8 flex min-h-14 w-full items-center justify-between gap-4 border border-[#34231a] bg-[#34231a] px-5 py-4 text-left text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#8c5c1c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b9812f] disabled:cursor-wait disabled:opacity-70">{busy ? "Envoi en cours…" : "Envoyer ma candidature"}{busy ? <Loader2 className="shrink-0 animate-pulse" size={18} /> : <ArrowUpRight className="shrink-0" size={18} />}</button>
      </fieldset>
    </form>
  );
}
