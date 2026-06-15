import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Images Grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop" 
                alt="Coffee shop interior" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop" 
                alt="Coffee pouring" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop" 
                alt="Barista making coffee" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800&auto=format&fit=crop" 
                alt="Somali tea" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-block px-3 py-1 bg-coffee-100 text-coffee-700 rounded-full text-sm font-semibold tracking-wide uppercase">
              Yaan Nahay?
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900">
              Isku darka Dhaqanka iyo Casriyeynta
            </h2>
            <p className="text-lg text-coffee-700 leading-relaxed">
              <span className="font-semibold text-coffee-900">Qaxwa Casri</span> ma ahan oo kaliya maqaaxi, waa goob kulmisa asxaabta iyo ehelka. Waxaan isku darnay dhadhanka qaniga ah ee qaxwada Soomaaliyeed ee caadiga ah iyo tayada casriga ah ee caalamiga ah.
            </p>
            <p className="text-lg text-coffee-700 leading-relaxed">
              Laga soo bilaabo sinjibiisha iyo heylka lagu daro qaxwadeena ilaa xirfadda baristayaasheena, waxaan damaanad qaadeynaa koob kasta inuu kuu sido farxad iyo dhadhan aadan ilaawi doonin.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-coffee-200">
              <div>
                <h4 className="font-bold text-2xl text-accent mb-1">100%</h4>
                <p className="text-coffee-600 font-medium">Qaxwo Dabiici ah</p>
              </div>
              <div>
                <h4 className="font-bold text-2xl text-accent mb-1">Jawi</h4>
                <p className="text-coffee-600 font-medium">Degan & Wanaagsan</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;