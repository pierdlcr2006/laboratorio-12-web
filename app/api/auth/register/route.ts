import { NextResponse } from "next/server";
import { createUser } from "@/lib/users";
import { checkRateLimit, recordFailedAttempt } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Todos los campos son requeridos." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "La contraseña debe tener al menos 6 caracteres." },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Rate limit for registration
    const rateLimit = checkRateLimit(`register:${normalizedEmail}`);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: rateLimit.message || "Demasiados intentos de registro." },
        { status: 429 }
      );
    }

    const user = await createUser(name, normalizedEmail, password);

    if (!user) {
      recordFailedAttempt(`register:${normalizedEmail}`);
      return NextResponse.json(
        { error: "El email ya está registrado." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        message: "Usuario creado exitosamente.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
