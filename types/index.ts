export type UserRole = "therapist" | "parent" | "supervisor";

export type AppUser = {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
  patientIds?: string[];
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  diagnosis: string;
  therapistNotes: string;
  programs: Program[];
  parentId?: string;
  therapistId?: string;
  createdAt: string;
};

export type ProgramPhase = "acquisition" | "fluency" | "maintenance" | "generalization";

export type Program = {
  id: string;
  name: string;
  description: string;
  target: string;
  phase: ProgramPhase;
  stimuli?: string[];
};

export type SessionRecord = {
  id: string;
  patientId: string;
  date: string;
  startTime: string;
  endTime?: string;
  programId: string;
  programName?: string;
  therapistId?: string;
  therapistName?: string;
  trials: Trial[];
  notes: string;
};

export type Trial = {
  id: string;
  response: "correct" | "prompt" | "error";
  timestamp: string;
};

export type AppointmentStatus = "scheduled" | "in-progress" | "completed" | "cancelled";

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  time: string;
  duration: number;
  status: AppointmentStatus;
  programId?: string;
};

export type ProgramStats = {
  programId: string;
  programName: string;
  sessionCount: number;
  totalTrials: number;
  correctTrials: number;
  accuracy: number;
  lastSessionDate?: string;
  trend: "improving" | "stable" | "declining";
};
