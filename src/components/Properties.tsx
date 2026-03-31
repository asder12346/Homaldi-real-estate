import { motion } from 'motion/react';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const properties = [
  {
    id: 1,
    title: 'The Azure Residence',
    location: 'Asokoro, Abuja',
    price: 'â¦ 450,000,000',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 5,
    baths: 6,
    sqft: '4,500',
    status: 'For Sale',
  },
  {
    id: 2,
    title: 'Emerald Villas',
    location: 'Maitama, Abuja',
    price: 'â¦ 320,000,000',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 4,
    baths: 4,
    sqft: '3,200',
    status: 'For Sale',
  },
  {
    id: 3,
    title: 'Sapphire Heights',
    location: 'Lekki Phase 1, Lagos',
    price: 'â¦ 280,000,000',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 3,
    baths: 3,
    sqft: '2,100',
    status: 'Sold',
  },
  {
    id: 4,
    title: 'Ruby Terraces',
    location: 'Garki, Abuja',
    price: 'â¦ 150,000,000',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 4,
    baths: 5,
    sqft: '3,800',
    status: 'For Sale',
  },
  {
    id: 5,
    title: 'Diamond Estate',
    location: 'Victoria Island, Lagos',
    price: 'â¦ 850,000,000',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 6,
    baths: 7,
    sqft: '5,500',
    status: 'For Sale',
  },
  {
    id: 6,
    title: 'Pearl Residences',
    location: 'Ikoyi, Lagos',
    price: 'â¦ 550,000,000',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 5,
    baths: 5,
    sqft: '4,200',
    status: 'For Sale',
  },
  {
    id: 7,
    title: 'Topaz Gardens',
    location: 'Wuse II, Abuja',
    price: 'â¦ 210,000,000',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 3,
    baths: 4,
    sqft: '2,800',
    status: 'For Sale',
  },
  {
    id: 8,
    title: 'Onyx Towers',
    location: 'Banana Island, Lagos',
    price: 'â¦ 1,200,000,000',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4e5ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 7,
    baths: 8,
    sqft: '8,500',
    status: 'For Sale',
  },
  {
    id: 9,
    title: 'Opal Court',
    location: 'Jabi, Abuja',
    price: 'â¦ 180,000,000',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    beds: 4,
    baths: 4,
    sqft: '3,000',
    status: 'Sold',
  }
];

export default function Properties({ limit, showHeader = true }: { limit?: number; showHeader?: boolean }) {
  const displayProperties = limit ? properties.slice(0, limit) : properties;

  return (
    <section id="properties" className={`bg-slate-50 relative ${showHeader ? 'py-24' : 'pb-24'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-primary mb-4"
              >
                Featured Properties
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="w-24 h-1 bg-accent mb-6"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-600"
              >
                Explore our portfolio of premium real estate developments, designed for luxury, comfort, and sustainability.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/properties"
                className="shrink-0 px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-full transition-colors inline-block"
              >
                View All Properties
              </Link>
            </motion.div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-primary shadow-sm">
                  {property.price}
                </div>
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm ${
                  property.status === 'Sold' ? 'bg-red-500' : 'bg-accent'
                }`}>
                  {property.status}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <MapPin size={16} className="text-accent" />
                  <span className="text-sm font-medium">{property.location}</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                  {property.title}
                </h3>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-slate-600">
                  <div className="flex items-center gap-2">
                    <Bed size={18} className="text-slate-400" />
                    <span className="text-sm font-medium">{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath size={18} className="text-slate-400" />
                    <span className="text-sm font-medium">{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Square size={18} className="text-slate-400" />
                    <span className="text-sm font-medium">{property.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
