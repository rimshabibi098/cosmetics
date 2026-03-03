export default function ContactPage() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-12 min-h-[90vh]">
      
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 animate-pulse tracking-tighter">
          CONTACT US
        </h1>
        <p className="text-white/70 mt-4 text-lg">Rimsha Cosmetic Shop is here to help you glow!</p>
      </div>

      {/* Main Contact Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        
        {/* Left Side: Contact Info */}
        <div className="glass-card p-8 flex flex-col justify-center space-y-8 border-l-4 border-pink-500">
          <div>
            <h3 className="text-2xl font-bold text-pink-300 mb-2">📍 Address</h3>
            <p className="text-white/80">Main Boulevard, Gulberg III, Lahore, Pakistan</p>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-cyan-300 mb-2">📞 Phone</h3>
            <p className="text-white/80">+92 300 1234567</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-yellow-300 mb-2">✉️ Email</h3>
            <p className="text-white/80">info@rimshacosmetics.com</p>
          </div>

          {/* Social Tags */}
          <div className="flex space-x-4 pt-4">
            <span className="px-4 py-2 bg-white/10 rounded-full text-xs font-bold border border-white/20">INSTAGRAM</span>
            <span className="px-4 py-2 bg-white/10 rounded-full text-xs font-bold border border-white/20">WHATSAPP</span>
          </div>
        </div>

        {/* Right Side: Animated Form */}
        <div className="glass-card p-8">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 opacity-70">Your Name</label>
              <input 
                type="text" 
                placeholder="Rimsha..."
                className="w-full bg-white/5 border border-white/20 rounded-lg p-3 outline-none focus:border-pink-500 transition-all text-white placeholder:text-white/30"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 opacity-70">Email Address</label>
              <input 
                type="email" 
                placeholder="example@mail.com"
                className="w-full bg-white/5 border border-white/20 rounded-lg p-3 outline-none focus:border-cyan-500 transition-all text-white placeholder:text-white/30"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 opacity-70">Message</label>
              <textarea 
                rows={4}
                placeholder="How can we help you?"
                className="w-full bg-white/5 border border-white/20 rounded-lg p-3 outline-none focus:border-yellow-500 transition-all text-white placeholder:text-white/30"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg font-black text-lg hover:shadow-[0_0_20px_rgba(236,72,153,0.6)] transition-all active:scale-95"
            >
              SEND MESSAGE 🚀
            </button>
          </form>
        </div>

      </div>

      {/* Subtle Bottom Information */}
      <div className="mt-12 text-center opacity-50 text-sm italic">
        * We usually respond within 24 hours.
      </div>
    </div>
  );
}