import { motion } from 'motion/react';
import { Building2, HardHat, MapPin } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'REAL ESTATE DEVELOPMENT',
    description:
      'We are a Real Estate Development & Infrastructure Company certified to International Standards. Our goal is to build and offer the best products in real Estate that stand the test of time.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  },
  {
    id: '02',
    title: 'CONSTRUCTION',
    description:
      'We are a leading builder in diverse market segments. Homadil has earned recognition for undertaking large, complex projects, fostering innovation, embracing emerging technologies, and making a difference for their clients.',
    icon: HardHat,
    image: 'https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  },
  {
    id: '03',
    title: 'SITE AND SERVICES',
    description:
      'We offer property, lands for sale and also help translate your idea into a flawlessly constructed home, on time and within your budget, by relying on our breadth of design and construction skills.',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1973&q=80',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent mx-auto"
          />
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } items-center gap-12 lg:gap-24`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-4 bg-slate-100 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500" />
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                {/* Number Badge */}
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center text-3xl font-serif font-bold shadow-lg z-10">
                  {service.id}
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="flex items-center gap-4 text-accent mb-2">
                  <service.icon size={32} strokeWidth={1.5} />
                  <span className="text-sm font-bold tracking-widest uppercase text-slate-400">
                    Service {service.id}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                  {service.title}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors group"
                  >
                    <span className="border-b-2 border-primary group-hover:border-accent pb-1">
                      Learn more
                    </span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      &rarr;
                    </motion.span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
