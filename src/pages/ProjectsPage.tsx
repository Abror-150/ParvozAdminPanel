import { useState } from "react";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { getProjects, addProject, updateProject, deleteProject } from "@/lib/data-store";
import { Project } from "@/lib/types";
import { CrudModal } from "@/components/CrudModal";

export default function ProjectsPage() {
  const [projects, setProjects] = useState(getProjects);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState({ title: "", imageUrl: "", url: "", type: "WEB" as "WEB" | "MOBILE" });

  const openAdd = () => { setEditing(null); setForm({ title: "", imageUrl: "", url: "", type: "WEB" }); setModalOpen(true); };
  const openEdit = (p: Project) => { setEditing(p); setForm({ title: p.title, imageUrl: p.imageUrl, url: p.url, type: p.type }); setModalOpen(true); };

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editing) updateProject(editing.id, form);
    else addProject(form);
    setProjects(getProjects());
    setModalOpen(false);
  };

  const handleDelete = (id: string) => { deleteProject(id); setProjects(getProjects()); };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loyihalar</h1>
          <p className="text-sm text-muted-foreground mt-1">Barcha loyihalarni boshqarish</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="glass-card rounded-xl overflow-hidden group"
          >
            <div className="aspect-video overflow-hidden bg-muted">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-foreground">{project.title}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${project.type === "WEB" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
                  {project.type}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" /> Havola
                </a>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(project)} className="p-1.5 rounded-lg text-muted-foreground hover:text-info hover:bg-info/10 transition-colors">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(project.id)} className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <CrudModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Loyihani tahrirlash" : "Yangi loyiha"}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Nomi</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Rasm URL</label>
            <input value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Havola</label>
            <input value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))} className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Turi</label>
            <div className="flex gap-2">
              {(["WEB", "MOBILE"] as const).map(t => (
                <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} className={`flex-1 py-2.5 rounded-lg border text-sm font-medium transition-colors ${form.type === t ? "border-primary bg-primary/10 text-primary" : "border-input text-muted-foreground hover:border-primary/50"}`}>
                  {t}
                </button>
              ))}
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
