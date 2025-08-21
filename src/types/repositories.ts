import { User, Project } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  createUser(user: User): Promise<User>;
}

export interface ProjectRepository {
  getAllProjects(): Promise<Project[]>;
  getProjectById(id: number): Promise<Project | null>;
  createProject(project: Project): Promise<Project>;
}

// Define other repository interfaces for Task, Blueprint, etc.