import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Crown } from "lucide-react";
import { getStaff } from "@/lib/auth";

export const Route = createFileRoute("/admin-app")({
  head: () => ({
    meta: [
      { title: "แอปแอดมิน PROKIM" },
      { name: "description", content: "ทางเข้าแอปแอดมิน PROKIM สำหรับพนักงานที่ได้รับอนุญาต" },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "แอปแอดมิน PROKIM" },
      { property: "og:description", content: "ระบบจัดการร้าน PROKIM สำหรับพนักงาน" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminAppEntry,
});

function AdminAppEntry() {
  const navigate = useNavigate();

  useEffect(() => {
    const destination = getStaff() ? "/admin/" : "/admin/login";
    navigate({ to: destination, replace: true });
  }, [navigate]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
      <div className="space-y-3">
        <Crown className="mx-auto h-10 w-10 text-gold" />
        <h1 className="text-xl font-semibold">กำลังเปิดแอปแอดมิน</h1>
        <p className="text-sm text-muted-foreground">โปรดเข้าสู่ระบบด้วยข้อมูลพนักงาน</p>
      </div>
    </main>
  );
}