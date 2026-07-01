import { HeroCarousel } from "@/components/ui/hero-carousel";
import { SectorCard } from "@/components/ui/sector-card";
import { Anchor, Building2, TrendingUp, Zap, ChevronRight } from "lucide-react";

export default function Home() {
  const sectors = [
    {
      title: "Logistics & Supply Chain",
      description: "Leverage Berbera's mega-port and the corridor to access East Africa's 120M+ consumer base with hyper-efficient customs.",
      bgClass: "bg-[url('/images/berbera_mega_port.jpg')]",
    },
    {
      title: "Financial Services",
      description: "100% foreign ownership and zero corporate tax in our new International Business District.",
      bgClass: "bg-[url('/images/somaliland_financial_district.jpg')]",
    },
    {
      title: "Aviation & Aerospace",
      description: "The Emirates of Africa. Heavy MRO facilities and express delivery hub reaching 3B people in 5 hours.",
      bgClass: "bg-[url('/images/africa_aviation_superhub.jpg')]",
    },
    {
      title: "Renewable Energy",
      description: "Invest in utility-scale solar and wind farms to power the Horn of Africa's industrial renaissance.",
      bgClass: "bg-[#006B3C]", // Fallback solid color for now
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Interactive Hero Carousel */}
      <HeroCarousel />

      {/* The Center of the World section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-gray-900 mb-6">
                The Center of the World.
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Geography is our ultimate sovereign wealth fund. Acting as the exact midway point between the industrial engines of Asia and the consumer markets of Europe and Africa, Somaliland offers unmatched transit efficiency.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Anchor, title: "The Bab-el-Mandeb Chokepoint", desc: "Proximity to a strait where ~12% of global trade passes daily." },
                  { icon: Building2, title: "1.4 Billion Consumer Access", desc: "Direct logistics advantage to the AfCFTA via the Berbera Corridor." },
                  { icon: Zap, title: "The East-West Axis", desc: "Save significant shipping days compared to routing around the Cape." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <item.icon className="w-6 h-6 text-[#006B3C]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Minimal Map or Graphic placeholder */}
            <div className="relative h-[500px] bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#006B3C] to-transparent" />
              <div className="text-center z-10 p-8">
                <GlobeIcon className="w-24 h-24 text-[#C9A84C] mx-auto mb-4 opacity-50" />
                <h3 className="font-cinzel text-2xl font-bold text-slate-800">Global Logistics Matrix</h3>
                <p className="text-slate-500 mt-2">Interactive transit calculator coming soon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Priority Sectors (Horizontal Scroll) */}
      <section className="py-24 bg-[#0B1120] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold mb-4">Investible Sectors</h2>
            <p className="text-gray-400 max-w-2xl">Discover opportunities across Somaliland's rapidly expanding economy, backed by robust investor protection laws.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-[#C9A84C] hover:text-white transition-colors font-medium">
            View All Sectors <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* Horizontal scroll container */}
        <div className="flex overflow-x-auto gap-6 px-8 pb-12 snap-x snap-mandatory scrollbar-hide">
          {sectors.map((sector, idx) => (
            <div key={idx} className="snap-center">
              <SectorCard {...sector} />
            </div>
          ))}
        </div>
      </section>

      {/* Next-Gen Free Economic Zones CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-[#DA291C] font-medium text-sm mb-6">
            <TrendingUp className="w-4 h-4" />
            Zero Friction Capital Flows
          </div>
          <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-gray-900 mb-6">
            100% Foreign Ownership. <br/>Zero Corporate Tax.
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Establish your presence in our Next-Gen Free Economic Zones with one-click digital business registration and English-Common-Law arbitration courts.
          </p>
          <button className="px-8 py-4 bg-[#C9A84C] hover:bg-[#b59540] text-white rounded-lg font-bold transition-all text-lg shadow-xl shadow-[#C9A84C]/20">
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
}

function GlobeIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
