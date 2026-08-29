"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth, type AuthUser } from "@/hooks/use-auth"
import {
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react"

type View = "choice" | "register" | "login" | "otp"

interface AuthPanelProps {
  onVerified?: (user: AuthUser) => void
  onClose?: () => void
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^0[5-7]\d{8}$/

export function AuthPanel({ onVerified, onClose }: AuthPanelProps) {
  const { setUser } = useAuth()
  const [view, setView] = useState<View>("choice")
  const [, setEmail] = useState("")
  const [pendingEmail, setPendingEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""])
  const [cooldown, setCooldown] = useState(0)
  const [showPassword, setShowPassword] = useState(false)
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  useEffect(() => {
    if (view === "otp") inputsRef.current[0]?.focus()
  }, [view])

  function startCooldown(seconds: number) {
    setCooldown(seconds)
  }

  async function postJson(url: string, body: unknown) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    return { res, data }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const form = e.currentTarget as HTMLFormElement
    const fd = new FormData(form)
    const payload = {
      firstName: String(fd.get("firstName") || "").trim(),
      lastName: String(fd.get("lastName") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      password: String(fd.get("password") || ""),
    }
    if (!EMAIL_RE.test(payload.email)) return setErr("Email invalide")
    if (!PHONE_RE.test(payload.phone)) return setErr("Téléphone: 0612345678")
    if (payload.password.length < 8) return setErr("Mot de passe ≥ 8 caractères")

    try {
      const { res, data } = await postJson("/api/auth/register", payload)
      if (!res.ok) return setErr(data.error || "Inscription impossible")
      setUser(data.user)
      setPendingEmail(payload.email)
      setEmail(payload.email)
      setInfo("Code envoyé par email. Saisissez-le pour vérifier votre compte.")
      setView("otp")
    } catch {
      setErr("Erreur réseau, réessayez")
    } finally {
      setBusy(false)
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const form = e.currentTarget as HTMLFormElement
    const fd = new FormData(form)
    const payload = {
      email: String(fd.get("email") || "").trim(),
      password: String(fd.get("password") || ""),
    }
    try {
      const { res, data } = await postJson("/api/auth/login", payload)
      if (!res.ok) return setErr(data.error || "Connexion impossible")
      setUser(data.user)
      if (data.needsVerification) {
        setPendingEmail(payload.email)
        setEmail(payload.email)
        setInfo("Compte non vérifié. Saisissez le code reçu par email.")
        setView("otp")
      } else {
        onVerified?.(data.user)
        onClose?.()
      }
    } catch {
      setErr("Erreur réseau, réessayez")
    } finally {
      setBusy(false)
    }
  }

  function setErr(msg: string | null) {
    setError(msg)
  }

  function handleCodeChange(idx: number, val: string) {
    const digit = val.replace(/\D/g, "").slice(-1)
    setCode((prev) => {
      const next = [...prev]
      next[idx] = digit
      return next
    })
    if (digit && idx < 5) inputsRef.current[idx + 1]?.focus()
  }

  function handleCodePaste(e: React.ClipboardEvent) {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
    if (text.length === 6) {
      e.preventDefault()
      setCode(text.split(""))
      inputsRef.current[5]?.focus()
    }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const full = code.join("")
    if (full.length !== 6) return setErr("Code à 6 chiffres")
    setBusy(true)
    try {
      const { res, data } = await postJson("/api/auth/verify-otp", {
        email: pendingEmail,
        code: full,
      })
      if (!res.ok) return setErr(data.error || "Code invalide")
      setUser(data.user)
      onVerified?.(data.user)
      onClose?.()
    } catch {
      setErr("Erreur réseau, réessayez")
    } finally {
      setBusy(false)
    }
  }

  async function handleResend() {
    if (cooldown > 0) return
    setError(null)
    setBusy(true)
    try {
      const { res, data } = await postJson("/api/auth/resend-otp", {
        email: pendingEmail,
      })
      if (!res.ok) {
        if (data.wait) startCooldown(data.wait)
        return setErr(data.error || "Renvoi impossible")
      }
      setInfo("Nouveau code envoyé par email.")
      startCooldown(60)
    } catch {
      setErr("Erreur réseau")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="w-full">
      {view === "choice" && (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#cbad8c]/10">
            <ShieldCheck className="h-7 w-7 text-[#cbad8c]" />
          </div>
          <div>
            <h2 className="font-playfair text-2xl text-neutral-900">Compte requis</h2>
            <p className="font-poppins text-sm text-neutral-600 mt-1">
              Connectez-vous ou créez un compte pour finaliser votre commande.
            </p>
          </div>
          <div className="space-y-3">
            <Button
              onClick={() => setView("login")}
              className="w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white h-11"
            >
              J&apos;ai déjà un compte
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              onClick={() => setView("register")}
              variant="outline"
              className="w-full rounded-full border-[#cbad8c]/30 text-[#8b7355] hover:bg-[#cbad8c]/5 h-11"
            >
              Créer un compte
            </Button>
          </div>
        </div>
      )}

      {view === "register" && (
        <form onSubmit={handleRegister} className="space-y-4">
          <Header
            title="Créer un compte"
            subtitle="Nom, email, téléphone et mot de passe."
            onBack={() => setView("choice")}
          />
          <Field icon={<User className="h-4 w-4 text-[#cbad8c]/60" />} label="Prénom">
            <Input name="firstName" required placeholder="Prénom" className={inputCls} />
          </Field>
          <Field icon={<User className="h-4 w-4 text-[#cbad8c]/60" />} label="Nom">
            <Input name="lastName" required placeholder="Nom" className={inputCls} />
          </Field>
          <Field icon={<Phone className="h-4 w-4 text-[#cbad8c]/60" />} label="Téléphone">
            <Input name="phone" required placeholder="0612345678" inputMode="tel" className={inputCls} />
          </Field>
          <Field icon={<Mail className="h-4 w-4 text-[#cbad8c]/60" />} label="Email">
            <Input name="email" type="email" required placeholder="votre@email.com" className={inputCls} />
          </Field>
          <Field icon={<Lock className="h-4 w-4 text-[#cbad8c]/60" />} label="Mot de passe (8+ caractères)">
            <PasswordField
              name="password"
              placeholder="••••••••"
              value={showPassword ? "text" : "password"}
              onToggle={() => setShowPassword((v) => !v)}
              visible={showPassword}
            />
          </Field>
          {error && <ErrMsg msg={error} />}
          <Button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white h-11"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Continuer"}
          </Button>
        </form>
      )}

      {view === "login" && (
        <form onSubmit={handleLogin} className="space-y-4">
          <Header title="Connexion" subtitle="Accédez à votre compte." onBack={() => setView("choice")} />
          <Field icon={<Mail className="h-4 w-4 text-[#cbad8c]/60" />} label="Email">
            <Input name="email" type="email" required placeholder="votre@email.com" className={inputCls} />
          </Field>
          <Field icon={<Lock className="h-4 w-4 text-[#cbad8c]/60" />} label="Mot de passe">
            <PasswordField
              name="password"
              placeholder="••••••••"
              value={showPassword ? "text" : "password"}
              onToggle={() => setShowPassword((v) => !v)}
              visible={showPassword}
            />
          </Field>
          {error && <ErrMsg msg={error} />}
          <Button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white h-11"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Se connecter"}
          </Button>
        </form>
      )}

      {view === "otp" && (
        <form onSubmit={handleVerify} className="space-y-4">
          <Header title="Vérification email" subtitle={`Code envoyé à ${pendingEmail}`} onBack={() => setView("choice")} />
          {info && (
            <div className="flex items-start gap-2 rounded-xl border border-[#cbad8c]/20 bg-[#cbad8c]/5 p-3">
              <CheckCircle2 className="h-4 w-4 text-[#cbad8c] mt-0.5 shrink-0" />
              <p className="font-poppins text-xs text-[#8b7355]">{info}</p>
            </div>
          )}
          <div className="flex justify-center gap-2" onPaste={handleCodePaste}>
            {code.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputsRef.current[i] = el
                }}
                value={d}
                onChange={(e) => handleCodeChange(i, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !d && i > 0) inputsRef.current[i - 1]?.focus()
                }}
                inputMode="numeric"
                maxLength={1}
                className="h-12 w-11 rounded-xl border border-[#cbad8c]/30 bg-white text-center text-lg font-bold text-neutral-900 focus-visible:ring-2 focus-visible:ring-[#cbad8c] outline-none"
              />
            ))}
          </div>
          {error && <ErrMsg msg={error} />}
          <Button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white h-11"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Vérifier mon compte"}
          </Button>
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0 || busy}
            className="w-full font-poppins text-sm text-[#8b7355] hover:text-[#cbad8c] disabled:opacity-50"
          >
            {cooldown > 0 ? `Renvoyer le code (${cooldown}s)` : "Renvoyer le code"}
          </button>
        </form>
      )}
    </div>
  )
}

const inputCls =
  "rounded-full border-[#cbad8c]/20 bg-white pl-9 pr-3 font-poppins text-sm focus-visible:ring-[#cbad8c] h-11 w-full"

function Header({ title, subtitle, onBack }: { title: string; subtitle: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        className="rounded-full p-2 text-[#8b7355] hover:bg-[#cbad8c]/10"
        aria-label="Retour"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
      <div>
        <h2 className="font-playfair text-xl text-neutral-900">{title}</h2>
        <p className="font-poppins text-xs text-neutral-600">{subtitle}</p>
      </div>
    </div>
  )
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label className="font-poppins text-xs font-semibold text-[#8b7355]">{label}</Label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2">{icon}</span>
        <div className="pl-9">{children}</div>
      </div>
    </div>
  )
}

function ErrMsg({ msg }: { msg: string }) {
  return <p className="font-poppins text-xs text-red-500">{msg}</p>
}

function PasswordField({
  name,
  placeholder,
  value,
  onToggle,
  visible,
}: {
  name: string
  placeholder: string
  value: string
  onToggle: () => void
  visible: boolean
}) {
  return (
    <div className="relative">
      <Input
        name={name}
        type={value}
        required
        placeholder={placeholder}
        className="rounded-full border-[#cbad8c]/20 bg-white pl-9 pr-11 font-poppins text-sm focus-visible:ring-[#cbad8c] h-11 w-full"
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-neutral-400 transition-colors hover:text-[#cbad8c]"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  )
}
