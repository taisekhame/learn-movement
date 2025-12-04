import { Terminal, Github, Twitter } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer mb-4">
                <div className="bg-primary/10 p-2 rounded-md">
                  <Terminal className="h-6 w-6 text-primary" />
                </div>
                <span className="text-xl font-bold tracking-tight">LearnMovement</span>
              </div>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Master the Move programming language. Build secure smart contracts on the Movement blockchain.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/learn"><span className="text-muted-foreground hover:text-foreground cursor-pointer">Documentation</span></Link></li>
              <li><Link href="/starters"><span className="text-muted-foreground hover:text-foreground cursor-pointer">Starter Kits</span></Link></li>
              <li><Link href="/playground"><span className="text-muted-foreground hover:text-foreground cursor-pointer">Playground</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-foreground flex items-center gap-2"><Github className="h-4 w-4" /> GitHub</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground flex items-center gap-2"><Twitter className="h-4 w-4" /> Twitter</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} LearnMovement. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
