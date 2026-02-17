import { useState } from "react";
import { motion } from "framer-motion";
import { getCompanyStats, updateCompanyStats } from "@/lib/data-store";
import { Users, FolderKanban, Clock, UserCheck, Save } from "lucide-react";

export default function CompanyStatsPage() {
  const [stats, setStats] = useState(getCompanyStats);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(stats);

  const handleSave = () => {
    const updated = updateCompanyStats(form);
    setStats(updated);
    setEditing(false);
  };

  const fields = [
    { key: "clientsCount" as const, label: "Mijozlar soni", icon: Users },
    { key: "projectsCount" as const, label: "Loyihalar soni", icon: FolderKanban },
    { key: "experienceYears" as const, label: "Tajriba (yil)", icon: Clock },
    { key: "teamMembers" as const, label: "Jamoa a'zolari", icon: UserCheck },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Kompaniya statistikasi</h1>
          <p className="text-sm text-muted-foreground mt-1">Kompaniya raqamlarini boshqarish</p>
        </div>
        {editing ? (
          <button onClick={handleSave} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
            <Save className="h-4 w-4" /> Saqlash
          </button>
        ) : (
          <button onClick={() => { setForm(stats); setEditing(true); }} className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all">
            Tahrirlash
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f, i) => (
          <motion.div
            key={f.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-6 stat-gradient"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{f.label}</span>
            </div>
            {editing ? (
              <input
                type="number"
                value={form[f.key]}
                onChange={e => setForm(prev => ({ ...prev, [f.key]: parseInt(e.target.value) || 0 }))}
                className="text-3xl font-bold bg-transparent text-foreground border-b-2 border-primary/30 focus:border-primary focus:outline-none w-full"
              />
            ) : (
              <p className="text-3xl font-bold text-foreground">{stats[f.key]}</p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
