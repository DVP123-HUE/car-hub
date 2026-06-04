import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import UserDashboard from "@/components/dashboard/UserDashboard"; 

export const dynamic = 'force-dynamic'; 

// CHỮ "export default" BẮT BUỘC PHẢI CÓ Ở DÒNG NÀY 👇
export default async function UserDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="w-full">
      <UserDashboard />
    </div>
  );
}