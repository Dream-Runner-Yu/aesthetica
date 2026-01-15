import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen p-8 md:p-24 flex flex-col items-center justify-between">
      <header className="w-full max-w-7xl flex justify-between items-center mb-12">
        <h1 className="text-2xl font-light tracking-widest uppercase">Aesthetica</h1>
        <nav className="hidden md:flex gap-8 text-sm text-gray-500">
          <a href="#" className="hover:text-black transition-colors">Discover</a>
          <a href="#" className="hover:text-black transition-colors">Vibe Index</a>
          <a href="#" className="hover:text-black transition-colors">Collaborate</a>
          <a href="#" className="hover:text-black transition-colors">Sign In</a>
        </nav>
      </header>

      <div className="w-full max-w-7xl flex-1 flex flex-col gap-16">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row gap-8 items-end">
          <div className="flex-1">
            <h2 className="text-6xl md:text-8xl font-thin leading-tight mb-6">
              Capture <br/>
              <span className="italic">The Moment</span>
            </h2>
            <p className="text-gray-500 max-w-md text-lg font-light">
              Not just sensory pleasure, but a record of truth, refinement, and inspiration.
            </p>
          </div>
          <div className="flex-1 h-[60vh] bg-gray-200 relative overflow-hidden rounded-sm">
             {/* Placeholder for immersive image */}
             <div className="absolute inset-0 bg-neutral-300 animate-pulse"></div>
             <span className="absolute bottom-4 right-4 text-xs text-white mix-blend-difference">
               Featured: Minimalist Architecture
             </span>
          </div>
        </section>

        {/* Vibe Index / Gallery */}
        <section className="py-12">
          <div className="flex justify-between items-baseline mb-8">
             <h3 className="text-xl font-light">Vibe Index</h3>
             <div className="flex gap-4 text-xs uppercase tracking-widest text-gray-400">
               <span>Color</span>
               <span>Mood</span>
               <span>Light</span>
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
             {/* Gallery Grid Items - Negative Space heavy */}
             {[1, 2, 3, 4, 5, 6].map((i) => (
               <div key={i} className="aspect-[4/5] bg-gray-100 relative group cursor-pointer">
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
                 <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-xs">
                   <p className="font-bold">EXIF Data</p>
                   <p className="text-gray-600">ISO 400 • f/2.8 • 1/500s</p>
                 </div>
               </div>
             ))}
          </div>
        </section>
      </div>
    </main>
  );
}
