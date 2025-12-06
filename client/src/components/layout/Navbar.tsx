import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Terminal, Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = location === href || location.startsWith(`${href}/`);
    
    return (
      <Link href={href}>
        <Button 
          variant="ghost" 
          className={cn(
            "text-sm hover:text-primary hover:bg-transparent transition-colors uppercase tracking-wide font-bold",
            isActive ? "text-primary bg-primary/10" : "text-muted-foreground"
          )}
        >
          {children}
        </Button>
      </Link>
    );
  };

  const NavItems = () => (
    <>
      <NavLink href="/learn">Learn</NavLink>
      <NavLink href="/starters">Starters</NavLink>
      <NavLink href="/playground">Playground</NavLink>
      <NavLink href="/testnet-tools">Testnet</NavLink>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-primary p-1 rounded-none">
              <Terminal className="h-6 w-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tighter group-hover:text-primary transition-colors">
              LEARN<span className="text-primary">MOVEMENT</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavItems />
          <div className="ml-4 flex items-center gap-4">
            <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-black rounded-none uppercase font-bold">
              Sign In
            </Button>
            <Button size="sm" className="bg-primary text-black hover:bg-white hover:text-black rounded-none font-bold uppercase">
              Get Started
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-[300px] border-l border-primary bg-black p-0">
              <div className="flex flex-col gap-6 p-8 mt-12">
                <NavItems />
                <div className="flex flex-col gap-4 mt-4 pt-4 border-t border-primary/20">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-black rounded-none h-12 uppercase font-bold">
                    Sign In
                  </Button>
                  <Button className="w-full bg-primary text-black hover:bg-white rounded-none h-12 uppercase font-bold">
                    Get Started
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
