import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center px-6 py-12 min-h-screen">
      
      {/* Main Container */}
      <div className="glass-card max-w-4xl w-full p-8 md:p-16 text-center shadow-2xl">
        
        {/* Founder Image Section */}
        <div className="relative w-48 h-48 mx-auto mb-8 group">
          {/* Animated RGB Ring around Image */}
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-spin-slow"></div>
          
          <div className="relative w-48 h-48">
            <Image 
              src="/rrimsha.jpeg" 
              alt="Rimsha - Founder" 
              fill 
              className="rounded-full object-cover border-4 border-white"
            />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 animate-pulse">
          About Rimsha Cosmetics
        </h1>

        <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-8">
          Welcome to <span className="font-bold text-pink-300">Rimsha Cosmetic Shop</span>! 
          Humara mission hai har larki ko confidence aur beauty provide karna. 
          Hum sirf products nahi bechtay, hum quality aur trust deliver karte hain.
        </p>

        <hr className="border-white/20 mb-10" />

        {/* Why Choose Us - Multicolored Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-pink-300 font-bold text-xl mb-2">✨ Our Vision</h3>
            <p className="text-sm opacity-80">
              International standard ke cosmetics ko Pakistan mein accessible banana taakay aapki skin hamesha glow kare.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-blue-300 font-bold text-xl mb-2">🌿 100% Pure</h3>
            <p className="text-sm opacity-80">
              Humare saare products dermatologically tested hain aur harmful chemicals se pak hain.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-12 flex flex-wrap justify-around gap-4">
          <div className="text-center">
            <h4 className="text-3xl font-bold">5k+</h4>
            <p className="text-xs uppercase tracking-widest opacity-70">Happy Clients</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold">200+</h4>
            <p className="text-xs uppercase tracking-widest opacity-70">Products</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold">24/7</h4>
            <p className="text-xs uppercase tracking-widest opacity-70">Support</p>
          </div>
        </div>

      </div>

      {/* Contact Button */}
      <div className="mt-10">
        <a href="/contact" className="px-10 py-4 bg-white text-black font-black rounded-full hover:bg-pink-500 hover:text-white transition-all shadow-xl">
          Get In Touch
        </a>
      </div>

    </div>
  );
}