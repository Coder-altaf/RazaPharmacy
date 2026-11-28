"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string | null;
}

interface StoredUser extends AuthUser {
  passwordHash: string;
  passwordSalt: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  registerUser: (
    name: string,
    email: string,
    phone: string,
    password: string,
  ) => Promise<AuthUser>;
  loginWithCredentials: (email: string, password: string) => Promise<AuthUser>;
  login: (userData: AuthUser, token?: string) => void;
  updateUser: (userData: Partial<AuthUser>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_STORAGE_KEY = "mediheal_users";
const USER_STORAGE_KEY = "mediheal_user";
const TOKEN_STORAGE_KEY = "mediheal_token";

const PBKDF2_ITERATIONS = 310000;

// Password hashing
async function hashPassword(password: string, salt: string): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure browser context required. Use HTTPS.");
  }

  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    key,
    256,
  );

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Generate random salt
function generateSalt(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

// Get registered users
function getStoredUsers(): StoredUser[] {
  try {
    const data = localStorage.getItem(USERS_STORAGE_KEY);

    if (!data) return [];

    const parsed = JSON.parse(data);

    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is StoredUser =>
        item &&
        typeof item.id === "string" &&
        typeof item.name === "string" &&
        typeof item.email === "string" &&
        typeof item.passwordHash === "string" &&
        typeof item.passwordSalt === "string",
    );
  } catch {
    return [];
  }
}

// Save registered users
function saveStoredUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

// Remove password details before returning user
function publicUser(storedUser: StoredUser): AuthUser {
  const { passwordHash, passwordSalt, ...user } = storedUser;
  return user;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore login session after refresh
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(USER_STORAGE_KEY);

      if (savedUser) {
        const parsedUser = JSON.parse(savedUser) as AuthUser;

        if (
          parsedUser &&
          typeof parsedUser.id === "string" &&
          typeof parsedUser.name === "string" &&
          typeof parsedUser.email === "string"
        ) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem(USER_STORAGE_KEY);
          localStorage.removeItem(TOKEN_STORAGE_KEY);
        }
      }
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Register new user
  const registerUser = useCallback(
    async (
      name: string,
      email: string,
      phone: string,
      password: string,
    ): Promise<AuthUser> => {
      const normalizedEmail = email.trim().toLowerCase();

      if (!name.trim() || !normalizedEmail || !phone.trim()) {
        throw new Error("Please fill in all required fields.");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        throw new Error("Please enter a valid email address.");
      }

      if (!/^[6-9]\d{9}$/.test(phone)) {
        throw new Error("Please enter a valid mobile number.");
      }

      if (password.length < 8) {
        throw new Error("Password must contain at least 8 characters.");
      }

      const users = getStoredUsers();

      const existingUser = users.find(
        (item) => item.email.toLowerCase() === normalizedEmail,
      );

      if (existingUser) {
        throw new Error("This email is already registered. Please login.");
      }

      const passwordSalt = generateSalt();
      const passwordHash = await hashPassword(password, passwordSalt);

      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        phone,
        avatar: null,
        passwordHash,
        passwordSalt,
      };

      saveStoredUsers([...users, newUser]);

      return publicUser(newUser);
    },
    [],
  );

  // Login using registered email and password
  const loginWithCredentials = useCallback(
    async (email: string, password: string): Promise<AuthUser> => {
      const normalizedEmail = email.trim().toLowerCase();

      if (!normalizedEmail || !password) {
        throw new Error("Please enter your email and password.");
      }

      const users = getStoredUsers();

      const existingUser = users.find(
        (item) => item.email.toLowerCase() === normalizedEmail,
      );

      if (!existingUser) {
        throw new Error("Account not found. Please register first.");
      }

      const enteredHash = await hashPassword(
        password,
        existingUser.passwordSalt,
      );

      if (enteredHash !== existingUser.passwordHash) {
        throw new Error("Incorrect password. Please try again.");
      }

      const userData = publicUser(existingUser);

      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      localStorage.removeItem(TOKEN_STORAGE_KEY);

      setUser(userData);

      return userData;
    },
    [],
  );

  // Existing login method - kept for compatibility
  const login = useCallback((userData: AuthUser, token?: string) => {
    if (!userData.id || !userData.name || !userData.email) {
      throw new Error("Invalid user information.");
    }

    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }

    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
  }, []);

  // Update profile
  const updateUser = useCallback((userData: Partial<AuthUser>) => {
    setUser((currentUser) => {
      if (!currentUser) return null;

      const updatedUser: AuthUser = {
        ...currentUser,
        ...userData,
      };

      // Update registered user record too
      const users = getStoredUsers();

      const updatedUsers = users.map((item) =>
        item.id === currentUser.id ? { ...item, ...userData } : item,
      );

      saveStoredUsers(updatedUsers);

      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));

      return updatedUser;
    });
  }, []);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        registerUser,
        loginWithCredentials,
        login,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
