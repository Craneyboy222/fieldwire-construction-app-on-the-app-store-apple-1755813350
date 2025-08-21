export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  status: string;
}

// Add other model interfaces like Task, Blueprint, Issue, etc.