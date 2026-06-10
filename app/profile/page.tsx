import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import SignOutButton from "@/components/signout-button";
import { FiUser, FiMail, FiShield, FiHash } from "react-icons/fi";

export default async function Profile() {
  const session = await getServerSession(authOptions);

  if (!session?.user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <FiShield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">AuthApp</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/profile"
              className="text-sm font-semibold text-blue-600"
            >
              Perfil
            </Link>
            <SignOutButton />
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl mb-6 shadow-lg shadow-blue-500/25">
            <span className="text-3xl font-bold text-white">
              {session.user?.name?.charAt(0)?.toUpperCase() || "U"}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800">
            {session.user?.name || "Usuario"}
          </h1>
          <p className="text-slate-500 mt-1">Información de tu cuenta</p>
        </div>

        {/* Profile Details */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {[
            { label: "Nombre", value: session.user?.name || "No disponible", icon: FiUser },
            { label: "Email", value: session.user?.email || "No disponible", icon: FiMail },
            { label: "ID de Usuario", value: session.user?.id || "No disponible", icon: FiHash },
            {
              label: "Proveedor",
              value:
                session.user.provider === "google"
                  ? "Google OAuth"
                  : session.user.provider === "github"
                    ? "GitHub OAuth"
                    : session.user.provider === "credentials"
                      ? "Credenciales"
                      : "No disponible",
              icon: FiShield,
            },
          ].map((field, i) => (
            <div
              key={i}
              className={`flex items-center gap-4 px-6 py-5 ${
                i !== 0 ? "border-t border-slate-100" : ""
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                <field.icon className="w-5 h-5 text-slate-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  {field.label}
                </p>
                <p className="text-slate-800 font-medium truncate">
                  {field.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Back to Dashboard */}
        <div className="text-center mt-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            ← Volver al Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
