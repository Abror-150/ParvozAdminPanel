// import { useState } from "react";
// import { Plus, Pencil, Trash2, Search } from "lucide-react";
// import { motion } from "framer-motion";
// import { getUsers, addUser, updateUser, deleteUser } from "@/lib/data-store";
// import { User } from "@/lib/types";
// import { CrudModal } from "@/components/CrudModal";

// export default function UsersPage() {
//   const [users, setUsers] = useState(getUsers);
//   const [search, setSearch] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);
//   const [editing, setEditing] = useState<User | null>(null);
//   const [form, setForm] = useState({ fullName: "", phone: "" });

//   const filtered = users.filter(u => u.fullName.toLowerCase().includes(search.toLowerCase()));

//   const openAdd = () => { setEditing(null); setForm({ fullName: "", phone: "" }); setModalOpen(true); };
//   const openEdit = (u: User) => { setEditing(u); setForm({ fullName: u.fullName, phone: u.phone }); setModalOpen(true); };

//   const handleSave = () => {
//     if (!form.fullName.trim() || !form.phone.trim()) return;
//     if (editing) {
//       updateUser(editing.id, form);
//     } else {
//       addUser(form);
//     }
//     setUsers(getUsers());
//     setModalOpen(false);
//   };

//   const handleDelete = (id: string) => {
//     deleteUser(id);
//     setUsers(getUsers());
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-foreground">Foydalanuvchilar</h1>
//           <p className="text-sm text-muted-foreground mt-1">Barcha foydalanuvchilarni boshqarish</p>
//         </div>
//         <button onClick={openAdd} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
//           <Plus className="h-4 w-4" /> Qo'shish
//         </button>
//       </div>

//       <div className="relative max-w-sm">
//         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//         <input
//           type="text"   
//           placeholder="Ism bo'yicha qidirish..."
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
//         />
//       </div>

//       <div className="glass-card rounded-xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b border-border">
//                 <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Ism</th>
//                 <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Telefon</th>
//                 <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Sana</th>
//                 <th className="text-right px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amallar</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filtered.map((user, i) => (
//                 <motion.tr
//                   key={user.id}
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: i * 0.05 }}
//                   className="border-b border-border/50 hover:bg-muted/30 transition-colors"
//                 >
//                   <td className="px-5 py-3.5 text-sm font-medium text-foreground">{user.fullName}</td>
//                   <td className="px-5 py-3.5 text-sm text-muted-foreground">{user.phone}</td>
//                   <td className="px-5 py-3.5 text-sm text-muted-foreground">{new Date(user.createdAt).toLocaleDateString("uz-UZ")}</td>
//                   <td className="px-5 py-3.5 text-right">
//                     <div className="inline-flex gap-1">
//                       <button onClick={() => openEdit(user)} className="p-2 rounded-lg text-muted-foreground hover:text-info hover:bg-info/10 transition-colors">
//                         <Pencil className="h-4 w-4" />
//                       </button>
//                       <button onClick={() => handleDelete(user.id)} className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
//                         <Trash2 className="h-4 w-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </motion.tr>
//               ))}
//             </tbody>
//           </table>
//           {filtered.length === 0 && (
//             <p className="text-center text-muted-foreground text-sm py-8">Foydalanuvchilar topilmadi</p>
//           )}
//         </div>
//       </div>

//       <CrudModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Tahrirlash" : "Yangi foydalanuvchi"}>
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-foreground mb-1.5">To'liq ism</label>
//             <input value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-foreground mb-1.5">Telefon raqam</label>
//             <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
//           </div>
//           <button onClick={handleSave} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
//             {editing ? "Saqlash" : "Qo'shish"}
//           </button>
//         </div>
//       </CrudModal>
//     </div>
//   );
// }
