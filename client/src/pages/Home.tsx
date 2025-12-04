import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Code2, Box, ShieldCheck } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_black_and_yellow_geometric_blockchain_pattern.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-black text-white">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 overflow-hidden border-b border-border">
          {/* Abstract Background Elements */}
          <div className="absolute inset-0 -z-10 bg-black">
             <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 clip-path-polygon-[20%_0%,_100%_0%,_100%_100%,_0%_100%]" />
             <img src={heroImage} alt="Hero Background" className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-40 mix-blend-screen" />
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="max-w-3xl space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary text-primary text-xs md:text-sm font-mono font-bold uppercase tracking-wider bg-primary/10">
                <span className="h-2 w-2 bg-primary animate-pulse" />
                v1.0 Live on Testnet
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter leading-none uppercase">
                Build on <br />
                <span className="text-primary">Movement</span>
              </h1>
              
              <p className="text-lg md:text-2xl text-gray-400 leading-relaxed max-w-xl font-light">
                Master the Move language. Build secure smart contracts. Join the fastest growing ecosystem.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
                <Link href="/learn">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 md:h-16 bg-primary text-black hover:bg-white hover:text-black rounded-none border-0 font-bold uppercase tracking-wide">
                    Start Learning <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/starters">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 h-14 md:h-16 border-2 border-white text-white hover:bg-white hover:text-black rounded-none bg-transparent font-bold uppercase tracking-wide">
                    View Starters
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-black">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group p-8 border border-border hover:border-primary transition-colors duration-300 bg-card">
                <div className="h-14 w-14 bg-primary text-black flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                  <Code2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">Interactive Labs</h3>
                <p className="text-gray-400 leading-relaxed">
                  Write, compile, and test Move code directly in your browser. No setup required.
                </p>
              </div>
              
              <div className="group p-8 border border-border hover:border-primary transition-colors duration-300 bg-card">
                <div className="h-14 w-14 bg-primary text-black flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                  <Box className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">Starter Kits</h3>
                <p className="text-gray-400 leading-relaxed">
                  Jumpstart your development with pre-built templates for Tokens, NFTs, and DeFi protocols.
                </p>
              </div>
              
              <div className="group p-8 border border-border hover:border-primary transition-colors duration-300 bg-card">
                <div className="h-14 w-14 bg-primary text-black flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">Secure by Design</h3>
                <p className="text-gray-400 leading-relaxed">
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
