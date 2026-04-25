import type { AppUser } from "@/types";
import { api } from "../api";

export const authAPI = {
  async login(email: string, password: string): Promise<{ isSigned: boolean; user: AppUser }> {
    try {
      console.log("📤 [Auth API] POST /auth/login");
      const response = await api.post<{ isSigned: boolean; user: AppUser }>(
        "/api/auth/login",
        { email, password }
      );
      console.log("📥 [Auth API] Login successful for:", response.data.user.email);
      return response.data;
    } catch (error) {
      console.error("❌ [Auth API] Error logging in:", error);
      throw error;
    }
  },
};
