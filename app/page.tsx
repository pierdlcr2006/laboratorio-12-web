"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { FiShield, FiUser, FiLayout, FiLogIn } from "react-icons/fi";
import SignOutButton from "@/components/signout-button";

export default function Home() {
  const { data: session, status } = useSession();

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
            {status === "authenticated" && session ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Perfil
                </Link>
                <SignOutButton />
              </>
            ) : (
              <Link
                href="/auth/signin"
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-500/25"
              >
                <FiLogIn className="w-4 h-4" />
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-6 py-20 w-full">
          {status === "authenticated" && session ? (
            /* Logged in welcome */
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl mb-8 shadow-lg shadow-emerald-500/25">
                <FiUser className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                ¡Bienvenido, {session.user?.name?.split(" ")[0] || "Usuario"}!
              </h1>
              <p className="text-lg text-slate-500 mb-10">
                Has iniciado sesión correctamente. Explora tu dashboard y
                gestiona tu perfil.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/dashboard"
                  className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-500/25"
                >
                  <FiLayout className="w-5 h-5" />
                  Ir al Dashboard
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all duration-200"
                >
                  <FiUser className="w-5 h-5" />
                  Ver Perfil
                </Link>
              </div>
            </div>
          ) : (
            /* Not logged in */
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-full mb-6">
                  <FiShield className="w-4 h-4" />
                  Autenticación Segura
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-slate-800 leading-tight mb-6">
                  Autenticación{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Simple y Segura
                  </span>
                </h1>
                <p className="text-lg text-slate-500 mb-10 leading-relaxed">
                  Implementación completa de NextAuth.js con Google, GitHub y
                  credenciales. Protección de rutas, bloqueo por intentos
                  fallidos y cifrado bcrypt.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/auth/signin"
                    className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg shadow-blue-500/25"
                  >
                    <FiLogIn className="w-5 h-5" />
                    Iniciar Sesión
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all duration-200"
                  >
                    Crear Cuenta
                  </Link>
                </div>
              </div>
              <div className="hidden lg:grid grid-cols-2 gap-4">
                {[
                  { icon: "🔐", title: "Google OAuth", desc: "Inicio rápido con tu cuenta Google" },
                  { icon: "🐙", title: "GitHub OAuth", desc: "Conecta con tu cuenta de GitHub" },
                  { icon: "🔑", title: "Credenciales", desc: "Email y contraseña con bcrypt" },
                  { icon: "🛡️", title: "Protección", desc: "Bloqueo tras 5 intentos fallidos" },
                ].map((feat, i) => (
                  <div
                    key={i}
                    className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="text-3xl mb-3">{feat.icon}</div>
                    <h3 className="font-semibold text-slate-800 mb-1">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-500">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
