import { config } from "@/config";
import type { SessionRecord } from "@/types";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: config.API_URL,
  timeout: config.REQUEST_TIMEOUT,
});

export const sessionsAPI = {
  async getAll(): Promise<SessionRecord[]> {
    try {
      console.log("📤 [Sessions API] GET /sessions");
      const response = await axiosInstance.get<SessionRecord[]>("/api/sessions");
      console.log("📥 [Sessions API] Received:", response.data.length, "sessions");
      return response.data;
    } catch (error) {
      console.error("❌ [Sessions API] Error fetching sessions:", error);
      throw error;
    }
  },

  async getById(id: string): Promise<SessionRecord | null> {
    try {
      console.log("📤 [Sessions API] GET /sessions/:id");
      const response = await axiosInstance.get<SessionRecord>(`/api/sessions/${id}`);
      return response.data;
    } catch (error) {
      console.error("❌ [Sessions API] Error fetching session:", error);
      throw error;
    }
  },

  async create(session: SessionRecord): Promise<SessionRecord> {
    try {
      console.log("📤 [Sessions API] POST /sessions");
      const response = await axiosInstance.post<SessionRecord>("/api/sessions", session);
      return response.data;
    } catch (error) {
      console.error("❌ [Sessions API] Error creating session:", error);
      throw error;
    }
  },

  async update(session: SessionRecord): Promise<SessionRecord> {
    try {
      console.log("📤 [Sessions API] PUT /sessions/:id");
      const response = await axiosInstance.put<SessionRecord>(
        `/api/sessions/${session.id}`,
        session
      );
      return response.data;
    } catch (error) {
      console.error("❌ [Sessions API] Error updating session:", error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      console.log("📤 [Sessions API] DELETE /sessions/:id");
      await axiosInstance.delete(`/api/sessions/${id}`);
    } catch (error) {
      console.error("❌ [Sessions API] Error deleting session:", error);
      throw error;
    }
  },

  async getForPatient(patientId: string): Promise<SessionRecord[]> {
    try {
      console.log("📤 [Sessions API] GET /sessions?patientId=:id");
      const response = await axiosInstance.get<SessionRecord[]>("/api/sessions", {
        params: { patientId },
      });
      return response.data;
    } catch (error) {
      console.error("❌ [Sessions API] Error fetching patient sessions:", error);
      throw error;
    }
  },

  async getForProgram(patientId: string, programId: string): Promise<SessionRecord[]> {
    try {
      console.log("📤 [Sessions API] GET /sessions?patientId=:id&programId=:id");
      const response = await axiosInstance.get<SessionRecord[]>("/api/sessions", {
        params: { patientId, programId },
      });
      return response.data;
    } catch (error) {
      console.error("❌ [Sessions API] Error fetching program sessions:", error);
      throw error;
    }
  },
};
