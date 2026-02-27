import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CartSheet } from "./cart-sheet";

interface NavbarProps {
  logo: string;
  links: { label: string; href: string }[];
}

export function Navbar({ logo, links }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-serif font-bold tracking-tighter italic">
          {logo}
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <Link
            key={`${link.label}-${link.href}`}
            href={link.href}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <CartSheet />
      </div>
    </nav>
  );
}
