import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StarterCard } from "@/components/ui/StarterCard";
import { mockStarters } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Starters() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-4">Starter Kits</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Production-ready templates to kickstart your next dApp.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search templates..." className="pl-10" />
          </div>
        </div>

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
