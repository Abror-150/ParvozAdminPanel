import { useState, useEffect } from "react";
import { Search, Eye } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { Order, Service } from "@/lib/types";
import { CrudModal } from "@/components/CrudModal";

const API = "https://api.parvozcompany.uz/order";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get<Order[]>(API);
        setOrders(res.data);
      } catch (err) {
        console.error("API fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Filtering
  const filtered = orders.filter((o) => {
    const matchSearch = o.name.toLowerCase().includes(search.toLowerCase());
    const matchService =
      !serviceFilter || (o.service && o.service.id === serviceFilter);
    return matchSearch && matchService;
  });

  // Services for filter dropdown
  const services = Array.from(
    new Map(
      orders.filter((o) => o.service).map((o) => [o.service!.id, o.service!])
    ).values()
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Buyurtmalar</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Barcha buyurtmalarni ko'rish va boshqarish
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Ism bo'yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Barcha xizmatlar</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-center text-muted-foreground text-sm py-8">
          Yuklanmoqda...
        </p>
      ) : (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Ism
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Telefon
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Xizmat
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Sana
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Amallar
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order, i) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-sm font-medium text-foreground">
                      {order.name}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">
                      {order.phone}
                    </td>
                    <td className="px-5 py-3.5">
                      {order.service ? (
                        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {order.service.title}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("uz-UZ")}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-1">
                        <button
                          onClick={() => setViewOrder(order)}
                          className="p-2 rounded-lg text-muted-foreground hover:text-info hover:bg-info/10 transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground text-sm py-8">
                Buyurtmalar topilmadi
              </p>
            )}
          </div>
        </div>
      )}

      <CrudModal
        open={!!viewOrder}
        onClose={() => setViewOrder(null)}
        title="Buyurtma tafsilotlari"
      >
        {viewOrder && (
          <div className="space-y-3">
            <div>
              <span className="text-xs text-muted-foreground">Ism</span>
              <p className="text-sm font-medium text-foreground">
                {viewOrder.name}
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Telefon</span>
              <p className="text-sm text-foreground">{viewOrder.phone}</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Xizmat</span>
              <p className="text-sm text-foreground">
                {viewOrder.service?.title}
              </p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Xabar</span>
              <p className="text-sm text-foreground">{viewOrder.message}</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Sana</span>
              <p className="text-sm text-foreground">
                {new Date(viewOrder.createdAt).toLocaleString("uz-UZ")}
              </p>
            </div>
          </div>
        )}
      </CrudModal>
    </div>
  );
}
