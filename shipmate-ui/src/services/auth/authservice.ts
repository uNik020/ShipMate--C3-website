// src/services/auth/authservice.ts
export type UserRole = "user" | "admin" | "provider";

export type AuthCredentials = {
  email: string;
  password: string;
  role?: UserRole;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarColor?: string;
};

const MOCK_USERS: Record<string, UserProfile> = {
  "user@demo.com": { id: "u1", name: "John Doe", email: "user@demo.com", role: "user", avatarColor: "#F97316" },
  "admin@demo.com": { id: "a1", name: "Admin One", email: "admin@demo.com", role: "admin", avatarColor: "#0EA5E9" },
  "provider@demo.com": { id: "p1", name: "Provider One", email: "provider@demo.com", role: "provider", avatarColor: "#34D399" },
};

export const authservice = {
  async login(creds: AuthCredentials) {
    // This is a demo stub. Replace with axios.post('/auth/login', creds)
    return new Promise<{ token: string; profile: UserProfile }>((resolve, reject) => {
      setTimeout(() => {
        const profile = MOCK_USERS[creds.email.toLowerCase()];
        if (!profile) return reject(new Error("Invalid credentials (demo)"));
        // role check if provided
        if (creds.role && creds.role !== profile.role) return reject(new Error("Role mismatch (demo)"));
        const token = "demo-token-" + profile.id;
        localStorage.setItem("shipmate_token", token);
        localStorage.setItem("shipmate_user", JSON.stringify(profile));
        resolve({ token, profile });
      }, 600);
    });
  },

  async register(payload: { name: string; email: string; password: string; role?: UserRole }) {
    // Demo: simply create a profile object
    const profile: UserProfile = {
      id: "u" + Date.now().toString(36),
      name: payload.name,
      email: payload.email,
      role: payload.role ?? "user",
      avatarColor: "#F97316",
    };
    localStorage.setItem("shipmate_token", "demo-token-" + profile.id);
    localStorage.setItem("shipmate_user", JSON.stringify(profile));
    return { token: "demo-token-" + profile.id, profile };
  },

  logout() {
    localStorage.removeItem("shipmate_token");
    localStorage.removeItem("shipmate_user");
  },

  getProfile(): UserProfile | null {
    const s = localStorage.getItem("shipmate_user");
    return s ? JSON.parse(s) : null;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem("shipmate_token");
  },
};
