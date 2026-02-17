import { useState, ChangeEvent } from "react";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Project } from "@/lib/types";
import { CrudModal } from "@/components/CrudModal";

const API = "https://api.parvozcompany.uz/project";
const UPLOAD_API = "https://api.parvozcompany.uz/upload";

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    imageFile: null as File | null,
    imageUrl: "",
    url: "",
    type: "WEB" as "WEB" | "MOBILE",
  });

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await axios.get<Project[]>(API);
      return res.data;
    },
  });

  // Mutations
  const addMutation = useMutation<Project, Error, Omit<Project, "id">>({
    mutationFn: async (data) => {
      const res = await axios.post<Project>(API, data);
      return res.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  const updateMutation = useMutation<Project, Error, Project>({
    mutationFn: async (data) => {
      const res = await axios.patch<Project>(`${API}/${data.id}`, data);
      return res.data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  const deleteMutation = useMutation<void, Error, string>({
    mutationFn: async (id) => {
      await axios.delete(`${API}/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  // Handlers
  const openAdd = () => {
    setEditing(null);
    setForm({ title: "", imageFile: null, imageUrl: "", url: "", type: "WEB" });
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title: p.title,
      imageFile: null,
      imageUrl: p.image,
      url: p.url,
      type: p.type,
    });
    setModalOpen(true);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post<{
        original: string;
        compressed: string;
      }>(UPLOAD_API, formData);

      setForm((f) => ({
        ...f,
        imageFile: file,
        imageUrl: res.data.compressed,
      }));
    } catch (err) {
      console.error("File upload failed", err);
    }
  };

  const handleSave = () => {
    if (!form.title.trim()) return;

    const payload = {
      title: form.title,
      image: form.imageUrl,
      url: form.url,
      type: form.type,
    };

    if (editing) {
      updateMutation.mutate({ ...editing, ...payload });
    } else {
      addMutation.mutate(payload);
    }

    // ✅ FORMNI TOZALAYMIZ
    setForm({
      title: "",
      imageFile: null,
      imageUrl: "",
      url: "",
      type: "WEB",
    });

    setEditing(null);
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Loyihalar</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Barcha loyihalarni boshqarish
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all"
        >
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      {isLoading ? (
        <p className="text-center text-muted-foreground py-8">Yuklanmoqda...</p>
      ) : (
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
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      project.type === "WEB"
                        ? "bg-info/10 text-info"
                        : "bg-success/10 text-success"
                    }`}
                  >
                    {project.type}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <ExternalLink className="h-3 w-3" /> Havola
                  </a>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEdit(project)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-info hover:bg-info/10 transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteId(project.id)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <CrudModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Loyihani tahrirlash" : "Yangi loyiha"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Nomi
            </label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Rasm
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-foreground"
            />
            {form.imageUrl && (
              <img
                src={form.imageUrl}
                alt="preview"
                className="mt-2 w-32 h-32 object-cover rounded-lg border border-input"
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Havola
            </label>
            <input
              value={form.url}
              onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Turi
            </label>
            <div className="flex gap-2">
              {(["WEB", "MOBILE"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, type: t }))}
                  className={`flex-1 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                    form.type === t
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-input text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all"
          >
            {editing ? "Saqlash" : "Qo'shish"}
          </button>
        </div>
      </CrudModal>
      <CrudModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="O‘chirishni tasdiqlash"
      >
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Rostdan ham ushbu loyihani o‘chirmoqchimisiz? Bu amalni qaytarib
            bo‘lmaydi.
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => setDeleteId(null)}
              className="flex-1 py-2.5 rounded-lg border border-input text-sm font-medium hover:bg-muted transition"
            >
              Yo‘q
            </button>

            <button
              onClick={() => {
                if (deleteId) handleDelete(deleteId);
                setDeleteId(null);
              }}
              className="flex-1 py-2.5 rounded-lg bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition"
            >
              Ha, o‘chirish
            </button>
          </div>
        </div>
      </CrudModal>
    </div>
  );
}
