import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & { id: number; role: "student" | "teacher" };
  }
  interface User {
    role: "student" | "teacher";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: number;
    role?: "student" | "teacher";
  }
}
