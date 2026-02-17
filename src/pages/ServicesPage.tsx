import { useState } from "react";
import { Plus, Pencil, Trash2, Globe, Smartphone, Palette, Search, Bot } from "lucide-react";
import { motion } from "framer-motion";
import { getServices, addService, updateService, deleteService } from "@/lib/data-store";
import { Service } from "@/lib/types";
import { CrudModal } from "@/components/CrudModal";

const iconMap: Record<string, any> = { Globe, Smartphone, Palette, Search, Bot };
const iconOptions = ["Globe", "Smartphone", "Palette", "Search", "Bot"];

export default function ServicesPage() {
  const [services, setServices] = useState(getServices);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState({ title: "", description: "", icon: "Globe" });

  const openAdd = () => { setEditing(null); setForm({ title: "", description: "", icon: "Globe" }); setModalOpen(true); };
  const openEdit = (s: Service) => { setEditing(s); setForm({ title: s.title, description: s.description, icon: s.icon }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editing) updateService(editing.id, form);
    else addService(form);
    setServices(getServices());
    setModalOpen(false);
  };

  const handleDelete = (id: string) => { deleteService(id); setServices(getServices()); };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Xizmatlar</h1>
          <p className="text-sm text-muted-foreground mt-1">Kompaniya xizmatlarini boshqarish</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] || Globe;
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-xl p-5 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(service)} className="p-1.5 rounded-lg text-muted-foreground hover:text-info hover:bg-info/10 transition-colors">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(service.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{service.title}</h3>
              <p className="text-xs text-muted-foreground">{service.description}</p>
            </motion.div>
          );
        })}
      </div>

      <CrudModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Xizmatni tahrirlash" : "Yangi xizmat"}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Nomi</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Tavsif</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Ikonka</label>
            <div className="flex gap-2">
              {iconOptions.map(name => {
                const I = iconMap[name];
                return (
                  <button
                    key={name}
                    onClick={() => setForm(f => ({ ...f, icon: name }))}
                    className={`p-2.5 rounded-lg border transition-colors ${form.icon === name ? "border-primary bg-primary/10 text-primary" : "border-input text-muted-foreground hover:border-primary/50"}`}
                  >
                    <I className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
          </div>
          <button onClick={handleSave} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
            {editing ? "Saqlash" : "Qo'shish"}
          </button>
        </div>
      </CrudModal>
    </div>
  );
}
