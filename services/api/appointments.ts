import { config } from "@/config";
import type { Appointment } from "@/types";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: config.API_URL,
  timeout: config.REQUEST_TIMEOUT,
});

export const appointmentsAPI = {
  async getAll(): Promise<Appointment[]> {
    try {
      console.log("📤 [Appointments API] GET /appointments");
      const response = await axiosInstance.get<Appointment[]>("/api/appointments");
      console.log("📥 [Appointments API] Received:", response.data.length, "appointments");
      return response.data;
    } catch (error) {
      console.error("❌ [Appointments API] Error fetching appointments:", error);
      throw error;
    }
  },

  async getById(id: string): Promise<Appointment | null> {
    try {
      console.log("📤 [Appointments API] GET /appointments/:id");
      const response = await axiosInstance.get<Appointment>(`/api/appointments/${id}`);
      return response.data;
    } catch (error) {
      console.error("❌ [Appointments API] Error fetching appointment:", error);
      throw error;
    }
  },

  async create(appointment: Appointment): Promise<Appointment> {
    try {
      console.log("📤 [Appointments API] POST /appointments");
      const response = await axiosInstance.post<Appointment>("/api/appointments", appointment);
      return response.data;
    } catch (error) {
      console.error("❌ [Appointments API] Error creating appointment:", error);
      throw error;
    }
  },

  async update(appointment: Appointment): Promise<Appointment> {
    try {
      console.log("📤 [Appointments API] PUT /appointments/:id");
      const response = await axiosInstance.put<Appointment>(
        `/api/appointments/${appointment.id}`,
        appointment
      );
      return response.data;
    } catch (error) {
      console.error("❌ [Appointments API] Error updating appointment:", error);
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      console.log("📤 [Appointments API] DELETE /appointments/:id");
      await axiosInstance.delete(`/api/appointments/${id}`);
    } catch (error) {
      console.error("❌ [Appointments API] Error deleting appointment:", error);
      throw error;
    }
  },

  async updateStatus(id: string, status: string): Promise<Appointment> {
    try {
      console.log("📤 [Appointments API] UPDATE status");
      const response = await axiosInstance.patch<Appointment>(`/api/appointments/${id}/status`, {
        status,
      });
      return response.data;
    } catch (error) {
      console.error("❌ [Appointments API] Error updating status:", error);
      throw error;
    }
  },
};
