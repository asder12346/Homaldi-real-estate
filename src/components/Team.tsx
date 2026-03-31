import { motion } from 'motion/react';
import { Mail, CheckCircle2 } from 'lucide-react';

const teamMembers = [
  {
    name: 'Bilkisu Ishaku Aliyu',
    role: 'CEO',
    degrees: 'B.A, MA. M.B.A',
    image: '/ceo.jpg',
    greeting: "Hi, i'm Bilikisu",
    bio: 'Bilkisu is a highly motivated professional with 15 plus years of real estate and management experience. She skillfully creates professional and loyal relationships. And, comfortable working independently as manager and leader and a collaborative team member. She applies business insight and experience and exercises decisive judgment to meet and exceed organizational goals.',
    expertise: 'Market research, Lead generation, Contract negotiation, Market intelligence, Sales Forecasting, Sales development, Sales territory growth and Consultative and relationship selling',
    email: 'bilkisu@homadil.com',
  },
  {
    name: 'Ishaku Yusuf',
    role: 'Founder / Executive Director',
    degrees: 'B.s.c, B.A, M.S.C, M.B.A',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    greeting: "Hi, i'm Ishaku",
    bio: "Ishaku brings 20+ years of experience in corporate real estate. He oversees Homaldil Realty's real estate portfolio. He has developed and delivered real estate strategies, transaction services and qualitative analysis at over 300 locations in 11 states. Negotiated leases, acquisitions, dispositions, capital expenditures and performed due diligence.",
    expertise: 'Corporate Real Estate Strategy, Property Acquisitions, Design and Construction, Portfolio and Risk Management, Project Management, Retail Strategy and Delivery.',
    email: 'ishaku@homadil.com',
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-4"
          >
            Meet Our Team
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-accent mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            The dedicated professionals behind our success, bringing together decades of expertise in engineering, design, and real estate.
          </motion.p>
        </div>

        <div className="space-y-24 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-16 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-5/12">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full p-8">
                    <p className="text-white/90 font-serif italic text-xl mb-2">{member.greeting}</p>
                    <h3 className="text-3xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-accent font-semibold uppercase tracking-wider text-sm">{member.role}</p>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-7/12 space-y-6">
                <div>
                  <h4 className="text-2xl font-bold text-primary mb-2">{member.name} <span className="text-base font-normal text-slate-500">({member.degrees})</span></h4>
                  <p className="text-accent font-semibold uppercase tracking-wider text-sm mb-6">{member.role}</p>
                  <p className="text-lg text-slate-600 leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                  <h5 className="font-bold text-primary mb-3 flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-accent" />
                    Areas of Expertise
                  </h5>
                  <p className="text-slate-600 leading-relaxed">
                    {member.expertise}
                  </p>
                </div>

                <div className="pt-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-3 px-6 py-3 bg-primary hover:bg-slate-800 text-white rounded-full transition-colors font-semibold"
                  >
                    <Mail size={18} />
                    <span>Email {member.name.split(' ')[0]} directly</span>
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
