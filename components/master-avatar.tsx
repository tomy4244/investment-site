import type { Master } from "@/lib/masters";
import Link from "next/link";

type MasterAvatarProps = {
  master: Master;
  size?: "md" | "lg";
  linked?: boolean;
};

export function MasterAvatar({
  master,
  size = "md",
  linked = false,
}: MasterAvatarProps) {
  const dimension = size === "lg" ? 56 : 44;
  const fontSize = size === "lg" ? "1.125rem" : "0.95rem";

  const avatar = (
    <span
      className="master-avatar"
      style={{
        width: dimension,
        height: dimension,
        fontSize,
        background: `linear-gradient(135deg, ${master.avatarFrom}, ${master.avatarTo})`,
      }}
      aria-hidden={linked ? undefined : true}
    >
      {master.initials}
    </span>
  );

  if (!linked) return avatar;

  return (
    <Link
      href={`/masters/${master.slug}`}
      className="master-avatar-link"
      aria-label={`查看${master.name}详情`}
    >
      {avatar}
    </Link>
  );
}
