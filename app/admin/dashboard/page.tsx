import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/dashboard/AdminDashboard";

export const dynamic = 'force-dynamic'; 

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // 1. Bảo mật: Không có session hoặc không phải Admin thì đá ra ngoài luôn
  if (!session || (session.user as any)?.role !== "ADMIN") {
    redirect("/");
  }

  // 2. Vì đã chắc chắn là Admin rồi, chỉ cần render đúng 1 cái AdminDashboard thôi
  return (
    <div className="w-full">
      <AdminDashboard />
    </div>
  );
}