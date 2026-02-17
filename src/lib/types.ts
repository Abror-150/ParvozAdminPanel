export interface User {
  id: string;
  fullName: string;
  phone: string;
  createdAt?: string;
}

export interface CompanyStats {
  id: string;
  clientsCount: number;
  projectsCount: number;
  experienceYears: number;
  teamMembers: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  createdAt?: string;
}

export interface Order {
  id: string;
  name: string;
  phone: string;
  message: string;
  serviceId: string;
  createdAt?: string;

  service: {
    id: string;
    title: string;
  };
}

export interface Project {
  id: string;
  title: string;
  image: string;
  url: string;
  type: "WEB" | "MOBILE";
  createdAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phoneNumber: string;
  service: string;
  message: string;
  createdAt?: string;
}
