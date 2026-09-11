import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";
import { MAX_CV_BYTES, RECRUITMENT_AVAILABILITY, RECRUITMENT_EMAIL, RECRUITMENT_EXPERIENCE, RECRUITMENT_ROLES } from "./recruitment-options";

const MAX_REQUEST_BYTES = MAX_CV_BYTES + 64 * 1024;
const text = (min: number, max: number) => z.string().trim().min(min).max(max).refine(value => !/[\u0000-\u001f\u007f]/.test(value));
const schema = z.object({
  fullName: text(2, 100),
  email: z.email().max(254),
  phone: text(8, 30).regex(/^\+?[\d\s().-]+$/).refine(value => value.replace(/\D/g, "").length >= 8),
  city: text(2, 100),
  role: z.enum(RECRUITMENT_ROLES),
  experience: z.enum(RECRUITMENT_EXPERIENCE),
  availability: z.enum(RECRUITMENT_AVAILABILITY),
  message: z.string().trim().max(2000),
  consent: z.literal("on"),
});

type ApplicationMail = {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
  attachments: { filename: string; content: Buffer; contentType: string }[];
};
type Dependencies = {
  send: (mail: ApplicationMail) => Promise<void>;
  limit: (request: Request) => Promise<boolean>;
};
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
const json = (body: object, status: number, headers = {}) => Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** Buffer only a bounded multipart payload, including when Content-Length is absent. */
async function readForm(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > MAX_REQUEST_BYTES) {
        await reader.cancel();
        throw new RangeError();
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }
  return new Response(Buffer.concat(chunks), { headers: { "Content-Type": request.headers.get("content-type") || "" } }).formData();
}

export async function handleRecruitment(request: Request, dependencies: Dependencies) {
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && origin !== new URL(request.url).origin)) {
    return json({ error: "Veuillez envoyer votre candidature depuis notre site." }, 403);
  }
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) {
    return json({ error: "Le format du formulaire est invalide." }, 400);
  }
  try {
    if (!await dependencies.limit(request)) return json({ error: "Trop de tentatives. Veuillez réessayer dans une heure." }, 429, { "Retry-After": "3600" });
  } catch {
    return json({ error: "Le service est momentanément indisponible. Veuillez réessayer plus tard." }, 503);
  }
  let form: FormData;
  try {
    form = await readForm(request);
  } catch (error) {
    return json({ error: error instanceof RangeError ? "Le CV doit peser au maximum 3 Mo." : "Le formulaire n’a pas pu être lu. Veuillez réessayer." }, error instanceof RangeError ? 413 : 400);
  }
  // Honeypot: never deliver bot submissions or log their contents.
  if (form.get("website")) return json({ error: "Le formulaire n’est pas valide." }, 400);
  const result = schema.safeParse(Object.fromEntries(form));
  if (!result.success) return json({ error: "Vérifiez les champs obligatoires et votre accord pour le traitement de la candidature." }, 400);
  const file = form.get("cv");
  if (!(file instanceof File) || form.getAll("cv").length !== 1 || file.size === 0) return json({ error: "Veuillez joindre votre CV au format PDF." }, 400);
  if (file.size > MAX_CV_BYTES) return json({ error: "Le CV doit peser au maximum 3 Mo." }, 413);
  if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== "application/pdf")) return json({ error: "Seuls les CV au format PDF sont acceptés." }, 400);
  const content = Buffer.from(await file.arrayBuffer());
  if (!/^%PDF-\d\.\d/.test(content.subarray(0, 8).toString()) || !content.subarray(-1024).includes(Buffer.from("%%EOF"))) {
    return json({ error: "Ce fichier ne semble pas être un PDF valide. Exportez à nouveau votre CV en PDF." }, 400);
  }
  const data = result.data;
  const reference = randomUUID();
  const fields = [
    ["Nom complet", data.fullName], ["Email", data.email], ["Téléphone", data.phone],
    ["Ville", data.city], ["Domaine souhaité", data.role], ["Expérience", data.experience],
    ["Disponibilité", data.availability], ["Présentation", data.message || "Non renseignée"],
    ["Consentement", "Accord donné pour le traitement de la candidature par Les Jumeaux."],
    ["Date de réception (UTC)", new Date().toISOString()], ["Référence", reference],
  ];
  try {
    await dependencies.send({
      to: RECRUITMENT_EMAIL,
      replyTo: data.email,
      subject: `Candidature · ${data.role} · ${data.fullName}`,
      text: `NOUVELLE CANDIDATURE — LES JUMEAUX\n\n${fields.map(([label, value]) => `${label} : ${value}`).join("\n\n")}\n\nCV en pièce jointe.`,
      html: `<html lang="fr"><body style="margin:0;background:#fffaf2;color:#34231a;font-family:Arial,sans-serif"><div style="max-width:640px;margin:24px auto;border:1px solid #b9812f"><div style="background:#34231a;color:#fffaf2;padding:28px"><p style="color:#efd49b">LES JUMEAUX · RECRUTEMENT</p><h1>Nouvelle candidature</h1></div><div style="padding:28px">${fields.map(([label, value]) => `<p style="margin:0 0 20px;line-height:1.7"><strong>${escape(label)}</strong><br><span style="white-space:pre-wrap">${escape(value)}</span></p>`).join("")}<p>Le CV est joint à cet email. Répondez directement pour contacter le candidat.</p></div></div></body></html>`,
      attachments: [{ filename: `CV-${reference}.pdf`, content, contentType: "application/pdf" }],
    });
    return json({ success: true, reference }, 200);
  } catch {
    console.error("[recruitment] Application email delivery failed");
    return json({ error: `L’envoi n’a pas pu être confirmé. Contactez ${RECRUITMENT_EMAIL} en cas de doute.` }, 503);
  }
}

// Shared counter when Redis is configured; bounded per-instance fallback otherwise.
const attempts = new Map<string, { count: number; expires: number }>();
export async function limitRecruitment(request: Request): Promise<boolean> {
  const ip = (process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") : request.headers.get("x-forwarded-for"))?.split(",")[0]?.trim() || "unknown";
  const key = `recruitment:rate:${createHash("sha256").update(ip).digest("hex")}`;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url || token) {
    if (!url || !token) throw new Error("Incomplete rate limit configuration");
    const response = await fetch(url, {
      method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n", 1, key]),
      signal: AbortSignal.timeout(4000), cache: "no-store",
    });
    if (!response.ok) throw new Error("Rate limit unavailable");
    const body = await response.json();
    if (body.error || typeof body.result !== "number") throw new Error("Invalid rate limit response");
    return body.result <= 5;
  }
  const now = Date.now();
  for (const [storedKey, value] of attempts) if (value.expires <= now) attempts.delete(storedKey);
  const value = attempts.get(key) || { count: 0, expires: now + 3600000 };
  if (!attempts.has(key) && attempts.size >= 5000) return false;
  value.count++;
  attempts.set(key, value);
  return value.count <= 5;
}
