import { SITE_NAME } from "@/lib/site";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        {SITE_NAME}
      </Link>
      <ThemeToggle />
    </header>
  );
}
