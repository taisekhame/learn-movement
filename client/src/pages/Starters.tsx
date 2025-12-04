import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StarterCard } from "@/components/ui/StarterCard";
import { mockStarters } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Starters() {
  const [activeFilter, setActiveFilter] = useState("All Kits");
  const filters = ["All Kits", "Apps", "Modules", "Game Development"];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar />
      
      {/* Header Section */}
      <div className="border-b border-white/10 bg-[#050505]">
        <div className="container px-4 md:px-6 py-16 md:py-24">
          <h1 className="text-5xl md:text-6xl font-extrabold uppercase tracking-tighter mb-6">
            Movement <span className="text-primary">Builder Kits</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl font-light leading-relaxed">
            Pre-configured development environments with everything you need to build on Movement. 
            Fork a template and start shipping in seconds.
          </p>
        </div>
      </div>

      <main className="flex-grow container px-4 md:px-6 py-12">
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                variant={activeFilter === filter ? "default" : "outline"}
                className={`rounded-full px-6 h-10 font-bold text-sm uppercase tracking-wide ${
                  activeFilter === filter 
                    ? "bg-primary text-black hover:bg-white" 
                    : "border-white/20 text-white hover:border-primary hover:text-primary bg-transparent"
                }`}
              >
                {filter}
              </Button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search kits..." 
              className="pl-10 bg-white/5 border-white/10 focus-visible:ring-primary rounded-full" 
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockStarters.map((starter) => (
            <StarterCard key={starter.id} starter={starter} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
