import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop" 
          alt="Coffee pouring" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/90 via-coffee-900/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent-100 backdrop-blur-sm mb-4">
            <span className="text-sm font-semibold tracking-wider uppercase text-amber-300">Dhadhan Gaar Ah</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Ku Soo Dhawaaw <br />
            <span className="text-amber-400 font-serif italic">Qaxwa Casri</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-lg leading-relaxed">
            Halkaan waxaad ka helaysaa qaxwada ugu wanaagsan, jawi degan, iyo dhadhan Soomaaliyeed oo casriyeysan. Kaalay oo nala wadaag farxadda.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#menu" 
              className="px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-white font-bold text-center transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(217,119,6,0.4)]"
            >
              Arag Liiska (Menu)
            </a>
            <a 
              href="#about" 
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-center transition-all backdrop-blur-sm"
            >
              Sheekadeena
            </a>
          </div>
        </div>
      </div>

      {/* Decorative element bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,130.98,130.12,200.7,120.7,243.6,114.9,283.67,75.4,321.39,56.44Z" fill="#fdf8f6"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;