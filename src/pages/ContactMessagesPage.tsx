import { useEffect, useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { ContactMessage } from "@/lib/types";
import { CrudModal } from "@/components/CrudModal";
import { fetchContactMessages, deleteContactMessage } from "@/lib/api";

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [viewMsg, setViewMsg] = useState<ContactMessage | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    setLoading(true);
    const data = await fetchContactMessages();
    setMessages(data);
    setLoading(false);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const confirmDelete = async () => {
    if (!deleteId) return;
    await deleteContactMessage(deleteId);
    setDeleteId(null);
    loadMessages();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Aloqa xabarlari</h1>
        <p className="text-sm text-muted-foreground">
          Mijozlardan kelgan xabarlar
        </p>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="px-5 py-3 text-left text-xs">Ism</th>
              <th className="px-5 py-3 text-left text-xs">Telefon</th>
              <th className="px-5 py-3 text-left text-xs">Xizmat</th>
              <th className="px-5 py-3 text-left text-xs">Xabar</th>
              <th className="px-5 py-3 text-left text-xs">Sana</th>
              <th className="px-5 py-3 text-right text-xs">Amallar</th>
            </tr>
          </thead>

          <tbody>
            {messages.map((msg, i) => (
              <motion.tr
                key={msg.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="border-b hover:bg-muted/30"
              >
                <td className="px-5 py-3 text-sm font-medium">{msg.name}</td>
                <td className="px-5 py-3 text-sm">{msg.phoneNumber}</td>
                <td className="px-5 py-3 text-sm">{msg.service}</td>
                <td className="px-5 py-3 text-sm truncate max-w-[200px]">
                  {msg.message}
                </td>
                <td className="px-5 py-3 text-sm">
                  {new Date(msg.createdAt).toLocaleDateString("uz-UZ")}
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="inline-flex gap-1">
                    <button
                      onClick={() => setViewMsg(msg)}
                      className="p-2 rounded-lg hover:bg-primary/10"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setDeleteId(msg.id)}
                      className="p-2 rounded-lg hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {!loading && messages.length === 0 && (
          <p className="text-center text-sm py-8 text-muted-foreground">
            Xabarlar topilmadi
          </p>
        )}
      </div>

      {/* VIEW MODAL */}
      <CrudModal
        open={!!viewMsg}
        onClose={() => setViewMsg(null)}
        title="Xabar tafsilotlari"
      >
        {viewMsg && (
          <div className="space-y-3">
            <Info label="Ism" value={viewMsg.name} />
            <Info label="Telefon" value={viewMsg.phoneNumber} />
            <Info label="Xizmat" value={viewMsg.service} />
            <Info label="Xabar" value={viewMsg.message} />
            <Info
              label="Sana"
              value={new Date(viewMsg.createdAt).toLocaleString("uz-UZ")}
            />
          </div>
        )}
      </CrudModal>

      {/* DELETE CONFIRM MODAL */}
      <CrudModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Xabarni o‘chirish"
      >
        <p className="text-sm">Rostdan ham bu xabarni o‘chirmoqchimisiz?</p>
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => setDeleteId(null)}
            className="px-4 py-2 rounded-lg border"
          >
            Bekor qilish
          </button>
          <button
            onClick={confirmDelete}
            className="px-4 py-2 rounded-lg bg-destructive text-white"
          >
            O‘chirish
          </button>
        </div>
      </CrudModal>
    </div>
  );
}

const Info = ({ label, value }: { label: string; value: string }) => (
  <div>
    <span className="text-xs text-muted-foreground">{label}</span>
    <p className="text-sm font-medium whitespace-pre-wrap">{value}</p>
  </div>
);
