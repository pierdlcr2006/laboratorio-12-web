interface RateLimitEntry {
  attempts: number;
  blockedUntil: Date | null;
}

const rateLimitMap: Map<string, RateLimitEntry> = new Map();

const MAX_ATTEMPTS = 5;
const BLOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutos

export function checkRateLimit(key: string): {
  allowed: boolean;
  remaining: number;
  message?: string;
} {
  const now = new Date();
  let entry = rateLimitMap.get(key);

  if (!entry) {
    entry = { attempts: 0, blockedUntil: null };
    rateLimitMap.set(key, entry);
  }

  // Check if blocked
  if (entry.blockedUntil && now < entry.blockedUntil) {
    const minutesLeft = Math.ceil(
      (entry.blockedUntil.getTime() - now.getTime()) / 60000
    );
    return {
      allowed: false,
      remaining: 0,
      message: `Demasiados intentos. Intenta de nuevo en ${minutesLeft} minuto(s).`,
    };
  }

  // Reset if block expired
  if (entry.blockedUntil && now >= entry.blockedUntil) {
    entry.attempts = 0;
    entry.blockedUntil = null;
  }

  // Check if should block
  if (entry.attempts >= MAX_ATTEMPTS) {
    entry.blockedUntil = new Date(now.getTime() + BLOCK_DURATION_MS);
    return {
      allowed: false,
      remaining: 0,
      message: `Demasiados intentos. Cuenta bloqueada por 15 minutos.`,
    };
  }

  return {
    allowed: true,
    remaining: MAX_ATTEMPTS - entry.attempts,
  };
}

export function recordFailedAttempt(key: string): void {
  const entry = rateLimitMap.get(key);
  if (entry) {
    entry.attempts++;
    if (entry.attempts >= MAX_ATTEMPTS) {
      entry.blockedUntil = new Date(Date.now() + BLOCK_DURATION_MS);
    }
  }
}

export function resetAttempts(key: string): void {
  rateLimitMap.delete(key);
}

// Clean up old entries periodically (every 30 mins)
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = new Date();
    for (const [key, entry] of rateLimitMap.entries()) {
      if (
        !entry.blockedUntil ||
        (entry.blockedUntil && now > entry.blockedUntil)
      ) {
        rateLimitMap.delete(key);
      }
    }
  }, 30 * 60 * 1000);
}
