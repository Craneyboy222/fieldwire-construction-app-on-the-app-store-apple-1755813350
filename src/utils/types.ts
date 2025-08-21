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
  start_date: Date;
  end_date: Date;
  status: string;
}

// Add more interfaces as needed