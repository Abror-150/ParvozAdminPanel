import { User, CompanyStats, Service, Order, Project, ContactMessage } from "./types";
import { mockUsers, mockCompanyStats, mockServices, mockOrders, mockProjects, mockContactMessages } from "./mock-data";

// Simple in-memory store with localStorage persistence
// Replace these functions with API calls when connecting to Prisma backend

function load<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(`parvoz_${key}`);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T): void {
  localStorage.setItem(`parvoz_${key}`, JSON.stringify(data));
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Users
export function getUsers(): User[] { return load("users", mockUsers); }
export function addUser(user: Omit<User, "id" | "createdAt">): User {
  const users = getUsers();
  const newUser: User = { ...user, id: generateId(), createdAt: new Date().toISOString() };
  users.push(newUser);
  save("users", users);
  return newUser;
}
export function updateUser(id: string, data: Partial<User>): User | null {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...data };
  save("users", users);
  return users[idx];
}
export function deleteUser(id: string): void {
  save("users", getUsers().filter(u => u.id !== id));
}

// Company Stats
export function getCompanyStats(): CompanyStats { return load("companyStats", mockCompanyStats); }
export function updateCompanyStats(data: Partial<CompanyStats>): CompanyStats {
  const stats = { ...getCompanyStats(), ...data };
  save("companyStats", stats);
  return stats;
}

// Services
export function getServices(): Service[] { return load("services", mockServices); }
export function addService(service: Omit<Service, "id" | "createdAt">): Service {
  const services = getServices();
  const newService: Service = { ...service, id: generateId(), createdAt: new Date().toISOString() };
  services.push(newService);
  save("services", services);
  return newService;
}
export function updateService(id: string, data: Partial<Service>): Service | null {
  const services = getServices();
  const idx = services.findIndex(s => s.id === id);
  if (idx === -1) return null;
  services[idx] = { ...services[idx], ...data };
  save("services", services);
  return services[idx];
}
export function deleteService(id: string): void {
  save("services", getServices().filter(s => s.id !== id));
}

// Orders
export function getOrders(): Order[] { return load("orders", mockOrders); }
export function updateOrder(id: string, data: Partial<Order>): Order | null {
  const orders = getOrders();
  const idx = orders.findIndex(o => o.id === id);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], ...data };
  save("orders", orders);
  return orders[idx];
}
export function deleteOrder(id: string): void {
  save("orders", getOrders().filter(o => o.id !== id));
}

// Projects
export function getProjects(): Project[] { return load("projects", mockProjects); }
export function addProject(project: Omit<Project, "id" | "createdAt">): Project {
  const projects = getProjects();
  const newProject: Project = { ...project, id: generateId(), createdAt: new Date().toISOString() };
  projects.push(newProject);
  save("projects", projects);
  return newProject;
}
export function updateProject(id: string, data: Partial<Project>): Project | null {
  const projects = getProjects();
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return null;
  projects[idx] = { ...projects[idx], ...data };
  save("projects", projects);
  return projects[idx];
}
export function deleteProject(id: string): void {
  save("projects", getProjects().filter(p => p.id !== id));
}

// Contact Messages
export function getContactMessages(): ContactMessage[] { return load("contactMessages", mockContactMessages); }
export function deleteContactMessage(id: string): void {
  save("contactMessages", getContactMessages().filter(m => m.id !== id));
}
