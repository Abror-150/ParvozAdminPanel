import { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { getContactMessages, deleteContactMessage } from "@/lib/data-store";
import { ContactMessage } from "@/lib/types";
import { CrudModal } from "@/components/CrudModal";

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState(getContactMessages);
  const [viewMsg, setViewMsg] = useState<ContactMessage | null>(null);

  const handleDelete = (id: string) => { deleteContactMessage(id); setMessages(getContactMessages()); };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Aloqa xabarlari</h1>
        <p className="text-sm text-muted-foreground mt-1">Mijozlardan kelgan xabarlar</p>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Ism</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Telefon</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Xizmat</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Xabar</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Sana</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg, i) => (
                <motion.tr
                  key={msg.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="px-5 py-3.5 text-sm font-medium text-foreground">{msg.name}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{msg.phoneNumber}</td>
                  <td className="px-5 py-3.5"><span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{msg.service}</span></td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground max-w-[200px] truncate">{msg.message}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{new Date(msg.createdAt).toLocaleDateString("uz-UZ")}</td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => setViewMsg(msg)} className="p-2 rounded-lg text-muted-foreground hover:text-info hover:bg-info/10 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(msg.id)} className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {messages.length === 0 && <p className="text-center text-muted-foreground text-sm py-8">Xabarlar topilmadi</p>}
        </div>
      </div>

      <CrudModal open={!!viewMsg} onClose={() => setViewMsg(null)} title="Xabar tafsilotlari">
        {viewMsg && (
          <div className="space-y-3">
            <div><span className="text-xs text-muted-foreground">Ism</span><p className="text-sm font-medium text-foreground">{viewMsg.name}</p></div>
            <div><span className="text-xs text-muted-foreground">Telefon</span><p className="text-sm text-foreground">{viewMsg.phoneNumber}</p></div>
            <div><span className="text-xs text-muted-foreground">Xizmat</span><p className="text-sm text-foreground">{viewMsg.service}</p></div>
            <div><span className="text-xs text-muted-foreground">Xabar</span><p className="text-sm text-foreground whitespace-pre-wrap">{viewMsg.message}</p></div>
            <div><span className="text-xs text-muted-foreground">Sana</span><p className="text-sm text-foreground">{new Date(viewMsg.createdAt).toLocaleString("uz-UZ")}</p></div>
          </div>
        )}
      </CrudModal>
    </div>
  );
}
