import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Terminal, BookOpen, Box, Rocket, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const NavItems = () => (
    <>
      <Link href="/learn">
        <Button variant="ghost" className="text-base">Learn</Button>
      </Link>
      <Link href="/starters">
        <Button variant="ghost" className="text-base">Starters</Button>
      </Link>
      <Link href="/playground">
        <Button variant="ghost" className="text-base">Playground</Button>
      </Link>
      <Link href="/testnet-tools">
        <Button variant="ghost" className="text-base">Testnet</Button>
      </Link>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-primary/10 p-2 rounded-md">
              <Terminal className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight">LearnMovement</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <NavItems />
          <div className="ml-4 flex items-center gap-2">
            <Button variant="outline" size="sm">Sign In</Button>
            <Button size="sm">Get Started</Button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-4 mt-8">
                <NavItems />
                <div className="flex flex-col gap-2 mt-4">
                  <Button variant="outline" className="w-full">Sign In</Button>
                  <Button className="w-full">Get Started</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
