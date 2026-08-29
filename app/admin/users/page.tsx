"use client";

import { useEffect, useState } from "react";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  verified: boolean;
  createdAt: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [secret, setSecret] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const [selected, setSelected] = useState<User | null>(null);
  const [editForm, setEditForm] = useState<Partial<User>>({});
  const [newPassword, setNewPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("admin_secret") || "";
    setSecret(saved);
  }, []);

  const load = async () => {
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        headers: { Authorization: `Bearer ${secret}` },
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur");
      setUsers(data.users || []);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erreur");
    }
  };

  useEffect(() => {
    if (secret && !unlocked) {
      setUnlocked(true);
      void load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secret]);

  const submitSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (!secret.trim()) return;
    setUnlocked(true);
    localStorage.setItem("admin_secret", secret.trim());
    void load();
  };

  if (!unlocked || !secret) {
    return (
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-md p-6 sm:p-10">
          <h1 className="font-playfair text-3xl font-semibold text-neutral-900">
            Accès restreint
          </h1>
          <p className="mt-2 font-poppins text-sm text-neutral-600">
            Cette zone est réservée à l’administration. Entrez le code secret pour continuer.
          </p>

          <form onSubmit={submitSecret} className="mt-8 space-y-4">
            <input
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="ADMIN_SECRET"
              autoFocus
              className="h-12 w-full rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
            />
            <button
              type="submit"
              className="h-12 w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-6 font-poppins text-sm font-semibold text-white shadow-md hover:opacity-90"
            >
              Accéder
            </button>
            {error && <p className="font-poppins text-sm text-red-600">{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  const openUser = (u: User) => {
    setSelected(u);
    setEditForm({
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      phone: u.phone,
      verified: u.verified,
    });
    setNewPassword("");
    setOtpCode("");
  };

  const saveUser = async () => {
    if (!selected) return;
    const res = await fetch(`/api/admin/users/${selected.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editForm),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Erreur");
      return;
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === selected.id ? { ...u, ...data.user } : u))
    );
    setSelected((prev) => (prev ? { ...prev, ...data.user } : prev));
    setError(null);
  };

  const resetPassword = async () => {
    if (!selected || !newPassword) return;
    const res = await fetch(`/api/admin/users/${selected.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action: "reset_password", newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Erreur");
      return;
    }
    setNewPassword("");
    setError(null);
  };

  const resendOtp = async () => {
    if (!selected) return;
    const res = await fetch(`/api/admin/users/${selected.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action: "resend_otp" }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Erreur");
      return;
    }
    setInfo(
      `Code OTP renvoyé à ${selected.email}. Le nouveau code est journalisé côté serveur (logs de l'admin).`
    );
    setError(null);
  };

  const verifyOtp = async () => {
    if (!selected || !otpCode) return;
    const res = await fetch(`/api/admin/users/${selected.id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action: "verify_otp", code: otpCode }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Erreur");
      return;
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === selected.id ? { ...u, ...data.user } : u))
    );
    setSelected((prev) => (prev ? { ...prev, ...data.user } : prev));
    setOtpCode("");
    setError(null);
  };

  const deleteUser = async () => {
    if (!selected) return;
    if (!confirm(`Supprimer ${selected.firstName} ${selected.lastName} ?`)) return;
    const res = await fetch(`/api/admin/users/${selected.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${secret}` },
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Erreur");
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== selected.id));
    setSelected(null);
  };

  return (
    <div className="min-h-screen bg-white p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-playfair text-3xl font-semibold text-neutral-900">Utilisateurs</h1>
            <p className="mt-2 font-poppins text-sm text-neutral-600">
              Gestion des comptes enregistrés stockés dans <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs">.data/users.json</code>.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <input
              type="password"
              value={secret}
              onChange={(e) => {
                const v = e.target.value;
                setSecret(v);
                localStorage.setItem("admin_secret", v);
              }}
              placeholder="ADMIN_SECRET"
              className="h-12 w-full rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm sm:w-64"
            />
            <button
              onClick={load}
              className="h-12 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-6 font-poppins text-sm font-semibold text-white shadow-md hover:opacity-90"
            >
              Charger
            </button>
          </div>
        </div>

        {error && <p className="mt-4 font-poppins text-sm text-red-600">{error}</p>}
        {info && <p className="mt-4 font-poppins text-sm text-green-700">{info}</p>}

        <div className="mt-8 overflow-x-auto rounded-3xl border border-[#cbad8c]/20 bg-white/85 shadow-sm">
          <table className="w-full min-w-[820px] text-left font-poppins text-sm">
            <thead className="bg-[#cbad8c]/5">
              <tr className="divide-x divide-[#cbad8c]/15">
                <th className="px-4 py-3 font-semibold text-[#8b7355]">Nom</th>
                <th className="px-4 py-3 font-semibold text-[#8b7355]">Email</th>
                <th className="px-4 py-3 font-semibold text-[#8b7355]">Téléphone</th>
                <th className="px-4 py-3 font-semibold text-[#8b7355]">Vérifié</th>
                <th className="px-4 py-3 font-semibold text-[#8b7355]">Créé le</th>
                <th className="px-4 py-3 font-semibold text-[#8b7355]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#cbad8c]/15">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#cbad8c]/5">
                  <td className="px-4 py-3 font-medium text-neutral-900">
                    {u.firstName} {u.lastName}
                  </td>
                  <td className="px-4 py-3 text-neutral-700">{u.email}</td>
                  <td className="px-4 py-3 text-neutral-700">{u.phone}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        u.verified
                          ? "font-semibold text-green-700"
                          : "font-semibold text-amber-700"
                      }
                    >
                      {u.verified ? "Oui" : "Non"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-700">
                    {new Date(u.createdAt).toLocaleString("fr-MA")}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => openUser(u)}
                      className="rounded-full bg-[#cbad8c]/10 px-3 py-1.5 font-poppins text-xs font-semibold text-[#8b7355] hover:bg-[#cbad8c]/20"
                    >
                      Gérer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <p className="p-6 font-poppins text-sm text-neutral-600">Aucun utilisateur pour le moment.</p>
          )}
        </div>

        {selected && (
          <div className="mt-8 rounded-3xl border border-[#cbad8c]/20 bg-white/85 p-6 shadow-sm">
            <h2 className="font-playfair text-xl font-semibold text-neutral-900">Gestion du compte</h2>
            <p className="mt-1 font-poppins text-xs text-neutral-600">ID : {selected.id}</p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="font-poppins text-sm font-semibold text-[#8b7355]">Prénom</label>
                <input
                  value={editForm.firstName || ""}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, firstName: e.target.value }))
                  }
                  className="h-12 w-full rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="font-poppins text-sm font-semibold text-[#8b7355]">Nom</label>
                <input
                  value={editForm.lastName || ""}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, lastName: e.target.value }))
                  }
                  className="h-12 w-full rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="font-poppins text-sm font-semibold text-[#8b7355]">Email</label>
                <input
                  value={editForm.email || ""}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="h-12 w-full rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="font-poppins text-sm font-semibold text-[#8b7355]">Téléphone</label>
                <input
                  value={editForm.phone || ""}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="h-12 w-full rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <label className="flex items-center gap-2 font-poppins text-sm text-neutral-800">
                <input
                  type="checkbox"
                  checked={!!editForm.verified}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, verified: e.target.checked }))
                  }
                />
                Compte vérifié
              </label>
              <button
                onClick={saveUser}
                className="h-11 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-6 font-poppins text-sm font-semibold text-white shadow-md hover:opacity-90"
              >
                Enregistrer
              </button>
            </div>

            <div className="mt-8 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 p-5">
              <h3 className="font-poppins text-sm font-semibold text-[#8b7355]">Mot de passe</h3>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <input
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Nouveau mot de passe"
                  type="password"
                  className="h-12 flex-1 rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
                />
                <button
                  onClick={resetPassword}
                  className="h-11 rounded-full border border-[#cbad8c]/30 px-6 font-poppins text-sm font-semibold text-[#8b7355] hover:bg-[#cbad8c]/5"
                >
                  Réinitialiser
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 p-5">
              <h3 className="font-poppins text-sm font-semibold text-[#8b7355]">OTP</h3>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <input
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="Code OTP"
                  className="h-12 flex-1 rounded-2xl border border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm"
                />
                <button
                  onClick={resendOtp}
                  className="h-11 rounded-full border border-[#cbad8c]/30 px-6 font-poppins text-sm font-semibold text-[#8b7355] hover:bg-[#cbad8c]/5"
                >
                  Renvoyer
                </button>
                <button
                  onClick={verifyOtp}
                  className="h-11 rounded-full border border-[#cbad8c]/30 px-6 font-poppins text-sm font-semibold text-[#8b7355] hover:bg-[#cbad8c]/5"
                >
                  Vérifier
                </button>
              </div>
              <p className="mt-2 font-poppins text-xs text-neutral-600">
                Renvoyer affiche le nouveau code en clair.
              </p>
            </div>

            <div className="mt-6">
              <button
                onClick={deleteUser}
                className="h-11 rounded-full border border-red-200 px-6 font-poppins text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                Supprimer ce compte
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
