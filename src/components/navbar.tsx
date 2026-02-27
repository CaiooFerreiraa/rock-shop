import { LucideIcon, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CartSheet } from "./cart-sheet";

interface NavbarProps {
  logo: string;
  links: { label: string; href: string }[];
}

export function Navbar({ logo, links }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-background/80 backdrop-blur-md border-b border-border">
      <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border border-primary/10 shadow-sm">
          <Image
            src="/logo.png"
            alt="Ametista Shop 9"
            fill
            className="object-cover"
          />
        </div>
        <div className="hidden lg:flex flex-col -space-y-1">
          <span className="text-xl font-serif font-bold tracking-tighter uppercase">
            Ametista
          </span>
          <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-primary/60 font-black">
            Shop 9
          </span>
        </div>
      </Link>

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
