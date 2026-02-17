import { User, CompanyStats, Service, Order, Project, ContactMessage } from "./types";

export const mockUsers: User[] = [
  { id: "1", fullName: "Aziz Karimov", phone: "+998901234567", createdAt: "2024-01-15T10:00:00Z" },
  { id: "2", fullName: "Dilnoza Rahimova", phone: "+998901234568", createdAt: "2024-02-20T14:30:00Z" },
  { id: "3", fullName: "Sardor Toshmatov", phone: "+998901234569", createdAt: "2024-03-10T09:15:00Z" },
  { id: "4", fullName: "Nodira Aliyeva", phone: "+998901234570", createdAt: "2024-04-05T16:45:00Z" },
  { id: "5", fullName: "Jasur Bekmurodov", phone: "+998901234571", createdAt: "2024-05-12T11:20:00Z" },
];

export const mockCompanyStats: CompanyStats = {
  id: "1",
  clientsCount: 150,
  projectsCount: 85,
  experienceYears: 7,
  teamMembers: 25,
};

export const mockServices: Service[] = [
  { id: "1", title: "Veb-sayt yaratish", description: "Zamonaviy va responsiv veb-saytlar ishlab chiqish", icon: "Globe", createdAt: "2024-01-01T00:00:00Z" },
  { id: "2", title: "Mobil ilova", description: "iOS va Android uchun mobil ilovalar yaratish", icon: "Smartphone", createdAt: "2024-01-01T00:00:00Z" },
  { id: "3", title: "UI/UX Dizayn", description: "Foydalanuvchi tajribasini yaxshilash uchun dizayn xizmatlari", icon: "Palette", createdAt: "2024-01-01T00:00:00Z" },
  { id: "4", title: "SEO Optimallashtirish", description: "Qidiruv tizimlarida yuqori o'rinlarni egallash", icon: "Search", createdAt: "2024-01-01T00:00:00Z" },
  { id: "5", title: "Telegram Bot", description: "Telegram botlarini ishlab chiqish va sozlash", icon: "Bot", createdAt: "2024-01-01T00:00:00Z" },
];

export const mockOrders: Order[] = [
  { id: "1", name: "Bobur Saidov", phone: "+998901111111", message: "Kompaniya uchun veb-sayt kerak", serviceId: "1", serviceName: "Veb-sayt yaratish", createdAt: "2024-12-01T10:00:00Z" },
  { id: "2", name: "Malika Usmonova", phone: "+998902222222", message: "Dokon uchun mobil ilova", serviceId: "2", serviceName: "Mobil ilova", createdAt: "2024-12-05T14:30:00Z" },
  { id: "3", name: "Otabek Nazarov", phone: "+998903333333", message: "Logotip va brending", serviceId: "3", serviceName: "UI/UX Dizayn", createdAt: "2024-12-10T09:00:00Z" },
  { id: "4", name: "Shaxlo Qodirova", phone: "+998904444444", message: "Google'da birinchi sahifaga chiqish kerak", serviceId: "4", serviceName: "SEO Optimallashtirish", createdAt: "2024-12-15T16:00:00Z" },
];

export const mockProjects: Project[] = [
  { id: "1", title: "TechStore Online", imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop", url: "https://techstore.uz", type: "WEB", createdAt: "2024-06-01T00:00:00Z" },
  { id: "2", title: "FoodDelivery App", imageUrl: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&h=300&fit=crop", url: "https://play.google.com/store/apps", type: "MOBILE", createdAt: "2024-07-15T00:00:00Z" },
  { id: "3", title: "EduPlatform", imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=300&fit=crop", url: "https://eduplatform.uz", type: "WEB", createdAt: "2024-08-20T00:00:00Z" },
  { id: "4", title: "HealthTracker", imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop", url: "https://apps.apple.com", type: "MOBILE", createdAt: "2024-09-10T00:00:00Z" },
];

export const mockContactMessages: ContactMessage[] = [
  { id: "1", name: "Anvar Ergashev", phoneNumber: "+998905555555", service: "Veb-sayt yaratish", message: "Yangi loyiha haqida ma'lumot olmoqchiman. Narxlari qancha?", createdAt: "2024-12-20T10:00:00Z" },
  { id: "2", name: "Gulnora Karimova", phoneNumber: "+998906666666", service: "Mobil ilova", message: "Restoran uchun buyurtma berish ilovasi kerak", createdAt: "2024-12-21T15:30:00Z" },
  { id: "3", name: "Rustam Holmatov", phoneNumber: "+998907777777", service: "Telegram Bot", message: "Avtomatik javob beruvchi bot kerak", createdAt: "2024-12-22T09:45:00Z" },
];
