import Image from 'next/image';
import Link from 'next/link';

export default function MainPage() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-4">
      
      {/* Background Decorative Elements (Floating Bubbles) */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] animate-bounce"></div>

      {/* Hero Section Container */}
      <div className="glass-card z-10 max-w-5xl w-full p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
        
        {/* Left Side: Profile Image with RGB Glow */}
        <div className="relative group w-64 h-64 md:w-80 md:h-80">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#ff0080] via-[#7928ca] to-[#4299e1] rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <div className="relative w-full h-full bg-black rounded-2xl overflow-hidden border-2 border-white/20">
            <Image 
              src="/cosmetic.jpg" 
              alt="Rimsha - CEO" 
              fill 
              className="object-cover transform group-hover:scale-110 transition-transform duration-700"
              priority
            />
          </div>
        </div>

        {/* Right Side: Text & Actions */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-sm font-black tracking-[0.3em] text-pink-400 uppercase">
            Welcome to the World of Beauty
          </h2>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight">
            RIMSHA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-500 to-cyan-400">
              COSMETIC SHOP
            </span>
          </h1>

          <p className="text-white/80 text-lg md:text-xl max-w-lg leading-relaxed">
            Discover premium skincare, luxury makeup, and organic beauty products 
            specially curated by Rimsha. Experience the glow you deserve.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
            <Link href="/shop" className="px-10 py-4 bg-white text-black font-black rounded-full hover:bg-pink-600 hover:text-white transition-all transform hover:-translate-y-1 shadow-xl text-center">
              SHOP NOW
            </Link>
            <Link href="/about" className="px-10 py-4 border-2 border-white/30 font-bold rounded-full hover:bg-white/10 transition-all text-center">
              OUR STORY
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Badges (Mobile Responsive) */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl z-10">
        {['Premium Quality', 'Eco-Friendly', 'Fast Delivery', 'Safe Payment'].map((text) => (
          <div key={text} className="glass-card py-4 px-2 text-center text-xs font-bold tracking-widest uppercase border-white/5 opacity-80">
            {text}
          </div>
        ))}
      </div>

    </div>
  );
}