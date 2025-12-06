import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Terminal, Menu, LogOut } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { authenticated, login, logout, user } = useAuth();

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

  const AuthButtons = () => (
    <>
      {authenticated ? (
        <>
          <div className="hidden md:flex items-center gap-2 px-3 py-1 border border-primary/30 bg-primary/5 rounded-sm">
            <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs font-mono text-primary">
              {user?.email?.address || user?.wallet?.address?.slice(0, 6) + "..." || "Connected"}
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={logout}
            className="border-white/20 text-white hover:border-primary hover:text-primary hover:bg-transparent rounded-none uppercase font-bold"
          >
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </>
      ) : (
        <>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={login}
            className="border-primary text-primary hover:bg-primary hover:text-black rounded-none uppercase font-bold"
          >
            Sign In
          </Button>
          <Button 
            size="sm" 
            onClick={login}
            className="bg-primary text-black hover:bg-white hover:text-black rounded-none font-bold uppercase"
          >
            Get Started
          </Button>
        </>
      )}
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
            <AuthButtons />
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
                  <AuthButtons />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
