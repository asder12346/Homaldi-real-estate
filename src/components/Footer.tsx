import { Facebook, Instagram, Twitter, Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300 pt-24 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Section */}
        <div className="bg-slate-800/50 rounded-3xl p-8 md:p-12 mb-16 border border-slate-700/50 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="w-full lg:w-1/2">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              We'd love to chat with you about our Real Estate...
            </h3>
            <p className="text-slate-400">Subscribe to our newsletter for the latest updates.</p>
          </div>
          <div className="w-full lg:w-1/2 max-w-md">
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 px-6 py-4 rounded-full bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-accent transition-colors"
                required
              />
              <button 
                type="submit"
                className="px-8 py-4 bg-accent hover:bg-amber-600 text-white font-bold rounded-full transition-colors flex items-center justify-center gap-2"
              >
                <span>Submit</span>
                <Send size={16} />
              </button>
            </form>
            <p className="text-sm text-slate-500 mt-3 ml-2">No worries, we don't spam your inbox.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <a href="#" className="text-2xl font-bold tracking-tight text-white inline-block">
              Homadil <span className="text-accent font-serif italic">Realty</span>
            </a>
            <p className="text-sm leading-relaxed text-slate-400">
              We have a unique combination of engineering, construction, design disciplines and expertise.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Useful Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#properties" className="hover:text-accent transition-colors">Our Properties</a></li>
              <li><a href="#team" className="hover:text-accent transition-colors">The Team</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Our Expertise</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#services" className="hover:text-accent transition-colors">Real Estate Development</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Construction</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Site and Services</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Design</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Brokerage</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>35 Lord Lugard Street,<br />Area 11, Garki, Abuja</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+2348035050592" className="hover:text-accent transition-colors">+(234) 803 505 0592</a>
                  <a href="tel:+2348133310871" className="hover:text-accent transition-colors">+(234) 813 331 0871</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent shrink-0" />
                <a href="mailto:info@homadil.com" className="hover:text-accent transition-colors">info@homadil.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Homadil Realty. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
