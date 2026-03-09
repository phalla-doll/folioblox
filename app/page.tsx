import Image from 'next/image';
import { ArrowRight, Circle, Hourglass, Square, Hexagon } from 'lucide-react';

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pb-24">
      {/* Hero Section */}
      <div className="relative mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#ff5100] via-[#cc2b00] to-[#1a0500] px-6 py-8 sm:px-12 sm:py-12 lg:px-16 lg:py-12 min-h-[85vh] flex flex-col">
          
          {/* Background Image Overlay */}
          <div className="absolute inset-0 z-0">
             <Image 
               src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop" 
               alt="Background" 
               fill 
               className="object-cover object-center opacity-50 mix-blend-multiply" 
               priority
               referrerPolicy="no-referrer"
             />
          </div>
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#1a0500] via-transparent to-transparent opacity-90"></div>

          {/* Header */}
          <header className="relative z-10 flex items-center justify-between">
            <div className="text-2xl font-black tracking-tight">Folioblox</div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-bold">
              <a href="#" className="hover:text-white/80 transition-colors">Home</a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">About</a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">Projects</a>
            </nav>
            <button className="flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 text-sm font-bold text-black hover:bg-gray-100 transition-colors">
              Get in touch
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f9532d] text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </header>

          <div className="flex-grow"></div>

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12 mt-24">
            <div className="max-w-2xl">
              <p className="mb-4 text-xl font-bold text-[#ffb84d]">Hey, I'm a</p>
              <h1 className="text-6xl sm:text-7xl lg:text-[7.5rem] font-black leading-[0.9] tracking-tighter">
                Creative<br />Director
              </h1>
            </div>
            <div className="max-w-xs pb-4 lg:pb-8">
              <h2 className="text-2xl font-bold mb-4 leading-tight">Great design should<br/>feel invisible.</h2>
              <p className="text-sm text-white/70 leading-relaxed font-medium">
                From logo to language, I build brands that connect and convert.
              </p>
            </div>
          </div>

          {/* Services */}
          <div className="relative z-10 mt-16 grid grid-cols-2 gap-8 border-t border-white/20 pt-8 md:grid-cols-4">
            {[
              { num: '01', title: 'Brand Strategy' },
              { num: '02', title: 'Brand Identity Design' },
              { num: '03', title: 'Packaging Design' },
              { num: '04', title: 'Creative Direction' },
            ].map((service) => (
              <div key={service.num}>
                <p className="mb-2 text-xs font-bold text-[#ffb84d]">#{service.num}</p>
                <p className="text-sm font-medium text-white/90">{service.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted By */}
        <div className="mt-4 flex flex-col items-center justify-between gap-8 rounded-[2rem] bg-[#141414] px-8 py-6 md:flex-row lg:px-12">
          <p className="text-sm font-medium text-white/60 max-w-[120px] leading-tight">
            Trusted by Brands I've<br/>Helped Shape
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
            <div className="flex items-center gap-2 text-base font-bold text-white/80">
              <Circle className="h-5 w-5" /> Supa Blox
            </div>
            <div className="flex items-center gap-2 text-base font-bold text-white/80">
              <Hourglass className="h-5 w-5" /> Hype Blox
            </div>
            <div className="flex items-center gap-2 text-base font-bold text-white/80">
              <Square className="h-5 w-5" /> Frame Blox
            </div>
            <div className="flex items-center gap-2 text-base font-bold text-white/80">
              <Hexagon className="h-5 w-5" /> Ultra Blox
            </div>
          </div>
        </div>
      </div>

      {/* Second Section */}
      <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8 mt-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-6 text-sm font-bold text-[#f9532d] uppercase tracking-wider">Behind the Designs</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
              Shaping<br />Experiences That<br />Make Life Simpler
            </h2>
          </div>
          <div className="flex flex-col justify-between pt-2">
            <p className="text-xl sm:text-2xl font-medium leading-snug text-white/90 max-w-md">
              I'm a product designer focused on building clean, intuitive interfaces that solve real-world problems.
            </p>
            <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
              <p className="text-sm text-white/50 max-w-[140px] leading-tight font-medium">
                Let's Build Something<br/>Meaningful Together
              </p>
              <button className="flex items-center gap-3 rounded-full bg-[#f9532d] pl-6 pr-2 py-2 text-sm font-bold text-white hover:bg-[#e04825] transition-colors">
                Get in touch
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#f9532d]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Images Grid */}
        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-zinc-900">
            <Image src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop" alt="Jacket" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
          </div>
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-zinc-900">
            <Image src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop" alt="Headphones" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
          </div>
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-zinc-900">
            <Image src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop" alt="Bottle" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </main>
  );
}
