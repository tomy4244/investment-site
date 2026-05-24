import { LearnDashboard } from "@/components/learn-dashboard";
import { SITE_NAME } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `投资学习路线 | ${SITE_NAME}`,
  description:
    "四阶段投资学习路线：新手、进阶、高级与大师阶段，跟踪进度并阅读精选中文文章。",
};

export default function LearnPage() {
  return <LearnDashboard />;
}
