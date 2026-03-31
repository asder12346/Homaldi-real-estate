import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1931&q=80"
                alt="Modern Architecture"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -right-8 md:-right-12 bg-white p-6 md:p-8 rounded-2xl shadow-xl max-w-[280px]"
            >
              <div className="text-4xl font-serif font-bold text-accent mb-2">15+</div>
              <p className="text-sm font-bold uppercase tracking-wider text-primary">Years of Excellence</p>
              <p className="text-sm text-slate-500 mt-2">Delivering world-class real estate solutions across the region.</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-bold tracking-widest uppercase mb-4">
                About Us
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                Building the Future, <br />
                <span className="font-serif italic text-slate-400 font-light">Restoring the Past</span>
              </h2>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed">
              We are a Real Estate Development & Infrastructure Company certified to International Standards. Our goal is to build and offer the best products in real Estate that stand the test of time.
            </p>

            <div className="space-y-4 pt-4">
              {[
                'Innovative Design Solutions',
                'Sustainable Construction Practices',
                'Uncompromising Quality Standards',
                'Client-Centric Approach'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <CheckCircle2 className="text-accent shrink-0" size={24} />
                  <span className="text-lg font-medium text-primary">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="pt-8">
              <a
                href="#team"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest text-white bg-primary hover:bg-slate-800 rounded-full transition-colors"
              >
                Meet Our Team
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
