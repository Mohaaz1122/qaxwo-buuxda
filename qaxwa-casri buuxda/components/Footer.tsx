import React, { useState } from 'react';
import { SVGS } from '../constants';
import { subscribeNewsletter } from '../services/geminiService';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setResult(null);

    const response = await subscribeNewsletter(email.trim());
    setResult({ success: response.success, message: response.message });
    setIsSubmitting(false);

    if (response.success) {
      setEmail('');
      setTimeout(() => setResult(null), 5000);
    }
  };

  return (
    <footer id="contact" className="bg-coffee-950 text-coffee-200 pt-20 pb-10 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              {SVGS.CoffeeCup}
              <span className="font-serif font-bold text-2xl tracking-wide">Qaxwa Casri</span>
            </div>
            <p className="text-coffee-300 text-sm leading-relaxed">
              Maqaaxida ugu wanaagsan ee kulmisa dhaqanka Soomaaliyeed ee qaxwada iyo casriyeynta caalamiga ah. Soo dhawoow oo dhadhamo farxad.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-white font-serif font-bold text-lg mb-4">Nala Soo Xiriir</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 text-accent">{SVGS.MapPin}</div>
                <span className="text-sm">Wadada Maka Al-Mukarama,<br/>Mogadishu, Somalia</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-accent">{SVGS.Phone}</div>
                <span className="text-sm">+252 61 234 5678</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-6">
            <h4 className="text-white font-serif font-bold text-lg mb-4">Saacadaha Shaqada</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 text-accent">{SVGS.Clock}</div>
                <div className="text-sm space-y-1">
                  <p className="flex justify-between w-40"><span className="text-white">Sabti - Khamiis:</span> <span>07:00 - 22:00</span></p>
                  <p className="flex justify-between w-40"><span className="text-white">Jimco:</span> <span>16:00 - 23:00</span></p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-6">
            <h4 className="text-white font-serif font-bold text-lg mb-4">Ka Mid Noqo Macaamiisheena</h4>
            <p className="text-sm text-coffee-300">Hel xogta ugu dambeysa iyo qiimo dhimis gaar ah.</p>
            <form className="space-y-2" onSubmit={handleNewsletterSubmit}>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email-kaaga..." 
                  className="bg-coffee-900 border border-coffee-800 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-accent text-white placeholder-coffee-500"
                  disabled={isSubmitting}
                />
                <button 
                  type="submit" 
                  disabled={isSubmitting || !email.trim()}
                  className="bg-accent hover:bg-accent-hover disabled:bg-coffee-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm shrink-0"
                >
                  {isSubmitting ? '...' : 'Dir'}
                </button>
              </div>
              {result && (
                <p className={`text-xs ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                  {result.message}
                </p>
              )}
            </form>
          </div>

        </div>

        <div className="border-t border-coffee-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-coffee-500">
          <p>&copy; {new Date().getFullYear()} Qaxwa Casri. Dhammaan xuquuqdu way dhowran tahay.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors">Shuruudaha</a>
            <a href="#" className="hover:text-accent transition-colors">Qarsoodiga</a>
            <a href="#admin" className="hover:text-accent transition-colors text-coffee-600">Admin</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;