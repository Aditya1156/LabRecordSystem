export interface Student {
  id: number;
  usn: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Experiment {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Assignment {
  id: number;
  student: Student;
  experiment: Experiment;
  createdAt: string;
}

export interface Marks {
  id: number;
  student: Student;
  writeUp: number;
  execution: number;
  viva: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  role: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalExperiments: number;
  totalAssignments: number;
  averageMarks: number;
}
