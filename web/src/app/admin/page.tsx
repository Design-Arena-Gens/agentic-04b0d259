import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/dashboard";

export const metadata: Metadata = {
  title: "Админ-панель автосервиса — Aurora AutoCare",
  description:
    "Живая демо-панель CRM Aurora Flow: контроль заказов, склад запчастей, расчёт зарплат и аналитика автосервиса.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
