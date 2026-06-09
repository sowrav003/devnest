"use client";

import { TextAlignEnd } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "@/components/themeBtn";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-tight">
            DevNest
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors relative ${
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="flex items-center gap-2 ml-4">
              <Button asChild>
                <Link href="/login">Login</Link>
              </Button>

              <Button variant="outline" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>

              <ModeToggle />
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center gap-2">
            <ModeToggle />

            <Sheet>
              <SheetTrigger aria-label="Open menu">
                <TextAlignEnd size={24} />
              </SheetTrigger>

              <SheetContent>
                <SheetHeader>
                  <SheetTitle className="text-center text-xl font-bold my-6">
                    DevNest
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col items-center gap-6 mt-8">
                  {navLinks.map((link) => {
                    const isActive = isActiveLink(link.href);

                    return (
                      <SheetClose key={link.href} asChild>
                        <Link
                          href={link.href}
                          className={`transition-colors ${
                            isActive
                              ? "text-primary font-semibold"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {link.name}
                        </Link>
                      </SheetClose>
                    );
                  })}

                  <div className="flex gap-3 mt-6">
                    <Button asChild>
                      <Link href="/login">Login</Link>
                    </Button>

                    <Button variant="outline" asChild>
                      <Link href="/signup">Sign Up</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </nav>
  );
}