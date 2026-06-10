import bcrypt from "bcryptjs";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

// Simulated in-memory database
const users: Map<string, UserRecord> = new Map();

export async function createUser(
  name: string,
  email: string,
  password: string
): Promise<UserRecord | null> {
  if (users.has(email)) {
    return null;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user: UserRecord = {
    id: crypto.randomUUID(),
    name,
    email,
    password: hashedPassword,
    createdAt: new Date(),
  };

  users.set(email, user);
  return user;
}

export async function verifyUser(
  email: string,
  password: string
): Promise<UserRecord | null> {
  const user = users.get(email);
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return null;

  return user;
}

export function getUserByEmail(email: string): UserRecord | undefined {
  return users.get(email);
}

export function userExists(email: string): boolean {
  return users.has(email);
}
