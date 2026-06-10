import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import SignOutButton from "@/components/signout-button";
import { FiUser, FiHome, FiCalendar, FiShield } from "react-icons/fi";

export default async function Dashboard() {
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
              className="text-sm font-semibold text-blue-600"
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
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-800">
            ¡Bienvenido, {session.user?.name?.split(" ")[0] || "Usuario"}!
          </h1>
          <p className="text-slate-500 mt-1">
            Este es tu panel de control personal.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[
            {
              label: "Sesión",
              value: "Activa",
              icon: FiShield,
              color: "from-emerald-400 to-teal-500",
              bg: "bg-emerald-50",
            },
            {
              label: "Proveedor",
              value:
                session.user.provider === "google"
                  ? "Google"
                  : session.user.provider === "github"
                    ? "GitHub"
                    : session.user.provider === "credentials"
                      ? "Credenciales"
                      : "OAuth",
              icon: FiUser,
              color: "from-blue-400 to-indigo-500",
              bg: "bg-blue-50",
            },
            {
              label: "Email",
              value: session.user.email || "No disponible",
              icon: FiCalendar,
              color: "from-violet-400 to-purple-500",
              bg: "bg-violet-50",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-md`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">
                    {stat.label}
                  </p>
                  <p className="text-slate-800 font-semibold truncate max-w-[200px]">
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/profile"
            className="group bg-white rounded-2xl border border-slate-100 shadow-sm p-8 hover:shadow-md hover:border-blue-200 transition-all duration-200"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <FiUser className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Mi Perfil</h2>
            </div>
            <p className="text-slate-500">
              Visualiza y gestiona la información de tu cuenta.
            </p>
          </Link>
          <Link
            href="/"
            className="group bg-white rounded-2xl border border-slate-100 shadow-sm p-8 hover:shadow-md hover:border-emerald-200 transition-all duration-200"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <FiHome className="w-6 h-6 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Inicio</h2>
            </div>
            <p className="text-slate-500">
              Regresa a la página principal de la aplicación.
            </p>
          </Link>
        </div>
      </main>
    </div>
  );
}
