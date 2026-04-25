import { config } from "@/config";
import type { Patient, ProgramStats, SessionRecord } from "@/types";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: config.API_URL,
  timeout: config.REQUEST_TIMEOUT,
});

export const patientsAPI = {
  async getAll(): Promise<Patient[]> {
    try {
      console.log("📤 [Patients API] GET /patients");
      const response = await axiosInstance.get<Patient[]>("/api/patients");
      console.log("📥 [Patients API] Received:", response.data.length, "patients");
      return response.data;
    } catch (error) {
      console.error("❌ [Patients API] Error fetching patients:", error);
      throw error;
    }
  },

  async getById(id: string): Promise<Patient | null> {
    try {
      console.log("📤 [Patients API] GET /patients/:id");
      const response = await axiosInstance.get<Patient>(`/api/patients/${id}`);
      return response.data;
    } catch (error) {
      console.error("❌ [Patients API] Error fetching patient:", error);
      throw error;
    }
  },

  async create(patient: Patient): Promise<Patient> {
    try {
      console.log("📤 [Patients API] POST /patients");
      const response = await axiosInstance.post<Patient>("/api/patients", patient);
      return response.data;
    } catch (error) {
      console.error("❌ [Patients API] Error creating patient:", error);
      throw error;
    }
  },

  async update(patient: Patient): Promise<Patient> {
    try {
      console.log("📤 [Patients API] PUT /patients/:id");
      const response = await axiosInstance.put<Patient>(`/api/patients/${patient.id}`, patient);
      return response.data;
    } catch (error) {
      console.error("❌ [Patients API] Error updating patient:", error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      console.log("📤 [Patients API] DELETE /patients/:id");
      await axiosInstance.delete(`/api/patients/${id}`);
    } catch (error) {
      console.error("❌ [Patients API] Error deleting patient:", error);
      throw error;
    }
  },

  async getPatientStats(patientId: string, sessions: SessionRecord[]): Promise<ProgramStats[]> {
    try {
      const patient = await this.getById(patientId);
      if (!patient) return [];

      return patient.programs.map((prog) => {
        const progSessions = sessions.filter(
          (s) => s.patientId === patientId && s.programId === prog.id
        );
        const allTrials = progSessions.flatMap((s) => s.trials);
        const correct = allTrials.filter((t) => t.response === "correct").length;
        const total = allTrials.length;
        const accuracy = total > 0 ? (correct / total) * 100 : 0;
        const lastSession = progSessions[progSessions.length - 1];

        let trend: ProgramStats["trend"] = "stable";
        if (progSessions.length >= 2) {
          const last = progSessions[progSessions.length - 1];
          const prev = progSessions[progSessions.length - 2];
          const lastAcc = last.trials.length > 0
            ? (last.trials.filter((t) => t.response === "correct").length / last.trials.length) * 100
            : 0;
          const prevAcc = prev.trials.length > 0
            ? (prev.trials.filter((t) => t.response === "correct").length / prev.trials.length) * 100
            : 0;
          if (lastAcc > prevAcc + 5) trend = "improving";
          else if (lastAcc < prevAcc - 5) trend = "declining";
        }

        return {
          programId: prog.id,
          programName: prog.name,
          sessionCount: progSessions.length,
          totalTrials: total,
          correctTrials: correct,
          accuracy,
          lastSessionDate: lastSession?.date,
          trend,
        };
      });
    } catch (error) {
      console.error("❌ [Patients API] Error getting stats:", error);
      throw error;
    }
  },
};
