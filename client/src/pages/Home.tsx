import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, Code2, Box, ShieldCheck } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_geometric_movement_pattern_with_fluid_lines_and_blocks.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          {/* Abstract Background Elements */}
          <div className="absolute inset-0 -z-10 bg-background">
             <div className="absolute top-0 right-0 w-3/4 h-full opacity-20 dark:opacity-10 bg-gradient-to-l from-primary/30 to-transparent pointer-events-none" />
             <img src={heroImage} alt="Hero Background" className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 opacity-30 object-contain mix-blend-overlay dark:mix-blend-screen" />
          </div>

          <div className="container px-4 md:px-6">
            <div className="max-w-2xl space-y-8">
              <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/30 text-primary bg-primary/5 backdrop-blur-sm">
                v1.0 Now Live on Testnet
              </Badge>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                Build the Future on <br />
                <span className="text-gradient">Movement</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Master the Move programming language with interactive lessons, instant feedback, and production-ready starter kits.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/learn">
                  <Button size="lg" className="text-lg px-8 h-14">
                    Start Learning <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/starters">
                  <Button variant="outline" size="lg" className="text-lg px-8 h-14">
                    View Starters
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-muted/30 border-y border-border/40">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Code2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Interactive Labs</h3>
                <p className="text-muted-foreground">
                  Write, compile, and test Move code directly in your browser. No setup required.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Box className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Starter Kits</h3>
                <p className="text-muted-foreground">
                  Jumpstart your development with pre-built templates for Tokens, NFTs, and DeFi protocols.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Secure by Design</h3>
                <p className="text-muted-foreground">
                  Learn the patterns that make Move one of the safest smart contract languages available.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
