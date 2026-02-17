import {
  Users,
  ShoppingCart,
  FolderKanban,
  MessageSquare,
  TrendingUp,
  Clock,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API } from "@/hooks/getEnv";
import { stat } from "fs";

export // Shu yerda get functions

const getOrders = async () => {
  const { data } = await axios.get(`${API}/order`);
  return data;
};

const getProjects = async () => {
  const { data } = await axios.get(`${API}/project`);
  return data;
};

const getContactMessages = async () => {
  const { data } = await axios.get(`${API}/contact-messages`);
  return data;
};

const getCompanyStats = async () => {
  const { data } = await axios.get(`${API}/company`);
  return data;
};

export default function Dashboard() {
  const { data: orders = [] } = useQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });
  console.log(orders);

  const { data: projects = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
  const { data: messages = [] } = useQuery({
    queryKey: ["messages"],
    queryFn: getContactMessages,
  });
  const { data: stats = {} as any } = useQuery({
    queryKey: ["stats", "companyStats"],
    queryFn: getCompanyStats,
  });
  const statsData = Array.isArray(stats) ? stats[0] : stats;

  const recentOrders = orders.slice(-3).reverse();
  const recentMessages = messages.slice(-3).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Boshqaruv paneli</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Parvoz kompaniyasi umumiy ko'rinishi
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Buyurtmalar"
          value={orders.length}
          icon={ShoppingCart}
          delay={0.1}
        />
        <StatCard
          title="Loyihalar"
          value={projects.length}
          icon={FolderKanban}
          delay={0.2}
        />
        <StatCard
          title="Xabarlar"
          value={messages.length}
          icon={MessageSquare}
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Mijozlar soni"
          value={statsData?.clientsCount || 0}
          icon={TrendingUp}
          delay={0.1}
        />
        <StatCard
          title="Tajriba (yil)"
          value={statsData?.experienceYears || 0}
          icon={Clock}
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-xl p-5"
        >
          <h2 className="text-base font-semibold text-foreground mb-4">
            So'nggi buyurtmalar
          </h2>
          <div className="space-y-3">
            {recentOrders.map((order: any) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {order.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {order.serviceName}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString("uz-UZ")}
                </span>
              </div>
            ))}
            {recentOrders.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                Buyurtmalar yo'q
              </p>
            )}
          </div>
        </motion.div>

        {/* Recent messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-5"
        >
          <h2 className="text-base font-semibold text-foreground mb-4">
            So'nggi xabarlar
          </h2>
          <div className="space-y-3">
            {recentMessages.map((msg: any) => (
              <div
                key={msg.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {msg.name}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {msg.message}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(msg.createdAt).toLocaleDateString("uz-UZ")}
                </span>
              </div>
            ))}
            {recentMessages.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                Xabarlar yo'q
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
