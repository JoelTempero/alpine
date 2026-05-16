import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Users, Bell, Calendar } from 'lucide-react'
import AnimatedElement from '../components/ui/AnimatedElement'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import { teamMembers } from '../data/team'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-cream to-warm">
        {/* Background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[600px] h-[600px] rounded-full blur-[80px] opacity-40 bg-gradient-to-br from-river to-moss -top-[200px] -right-[100px] animate-[drift_20s_ease-in-out_infinite]" />
          <div className="absolute w-[400px] h-[400px] rounded-full blur-[80px] opacity-40 bg-gradient-to-br from-accent to-stone -bottom-[100px] left-[10%] animate-[drift_15s_ease-in-out_infinite_reverse]" />
          <div className="absolute w-[300px] h-[300px] rounded-full blur-[80px] opacity-30 bg-river top-[40%] right-[20%] animate-[drift_18s_ease-in-out_infinite_2s]" />
          {/* Braided river lines */}
          <div className="absolute bottom-0 left-0 right-0 h-[300px] opacity-15">
            {[50, 80, 110, 140, 170].map((bottom, i) => (
              <div
                key={i}
                className="absolute h-[3px] rounded bg-gradient-to-r from-transparent via-river to-transparent"
                style={{
                  bottom: `${bottom}px`,
                  left: `${[0, 10, 5, 15, 8][i]}%`,
                  width: `${[60, 45, 55, 40, 50][i]}%`,
                  animation: `riverFlow 8s ease-in-out infinite ${[0, 1, 2, 0.5, 1.5][i]}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-16 py-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-sm font-semibold tracking-[0.15em] uppercase text-river mb-5"
          >
            Presbyterian Church of Aotearoa New Zealand
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-[var(--font-display)] text-[clamp(3rem,7vw,5.5rem)] font-normal leading-[1.1] tracking-tight text-alpine mb-5"
          >
            Resourcing the{' '}
            <em className="italic text-river">Braided River</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-[var(--font-display)] text-xl md:text-2xl text-text-light mb-8 max-w-[600px]"
          >
            Nurturing communities, churches and ministries across Canterbury, Marlborough, Tasman, Golden Bay and Westland.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/about-us"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-alpine text-white rounded-full text-sm font-medium hover:bg-river-deep hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(45,90,102,0.3)] transition-all duration-300 no-underline"
            >
              Discover More
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-text border-2 border-stone rounded-full text-sm font-medium hover:border-river hover:text-river hover:-translate-y-1 transition-all duration-300 no-underline"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>

        <style>{`
          @keyframes drift {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(2deg); }
          }
          @keyframes riverFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </section>

      {/* About Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-16">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedElement>
            <div className="relative">
              <img
                src="https://alpinepresbytery.org/wp-content/uploads/2021/02/shutterstock_741254695-1024x680.jpg"
                alt="New Zealand Alpine Landscape"
                className="w-full h-[500px] lg:h-[600px] object-cover rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.12)]"
              />
              <div className="absolute w-[200px] h-[200px] bg-river rounded-3xl -bottom-10 -right-10 -z-10 hidden lg:block" />
            </div>
          </AnimatedElement>
          <div>
            <AnimatedElement delay={0.1}>
              <p className="text-sm font-semibold tracking-[0.15em] uppercase text-river mb-3">
                Who We Are
              </p>
              <h2 className="font-[var(--font-display)] text-3xl md:text-4xl lg:text-[2.75rem] font-normal leading-tight text-alpine mb-6">
                United by <em className="italic text-river">Mountains</em>, Connected by{' '}
                <em className="italic text-river">Faith</em>
              </h2>
            </AnimatedElement>
            <AnimatedElement delay={0.2}>
              <p className="text-text-light text-lg leading-relaxed mb-5">
                Alpine Presbytery is part of the Presbyterian Church of Aotearoa New Zealand, serving the region that sweeps north of the Waitaki River, through Canterbury and Marlborough, around Tasman, Golden Bay and Westland.
              </p>
              <p className="text-text-light text-lg leading-relaxed mb-8">
                The name "Alpine" unites us—every former Presbytery in our region has mountain ranges within it, with the main divide joining us together. The image of a braided river represents our ministries: unity and diversity, with each "braid" being honoured and cherished.
              </p>
            </AnimatedElement>
            <AnimatedElement delay={0.3}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-stone/20">
                {[
                  { number: '40+', label: 'Parishes & Ministries' },
                  { number: '5', label: 'Regions Served' },
                  { number: '1', label: 'United Community' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-[var(--font-display)] text-3xl lg:text-4xl font-medium text-alpine leading-none">
                      {stat.number}
                    </div>
                    <div className="text-xs text-text-light mt-2">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <Section dark tag="Our Values" title="Growing in Love and Grace">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Nurturing & Resourcing',
              description: 'We nurture and resource the life of our communities, churches and ministries, in response to the life of God among us and in all creation.',
              icon: <Calendar className="w-9 h-9" />,
            },
            {
              title: 'Living Our Calling',
              description: 'We seek to live out our calling as God\'s children, welcomed by God\'s giant \'Haere Mai!\' From youngest to oldest, people are valued and ministries encouraged.',
              icon: <Users className="w-9 h-9" />,
            },
            {
              title: 'Welcoming Diversity',
              description: 'We respectfully value our unity while celebrating our diversity. Each congregation is well connected, working together for the sake of the Gospel.',
              icon: <Bell className="w-9 h-9" />,
            },
          ].map((value, i) => (
            <AnimatedElement key={value.title} delay={i * 0.1}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)] transition-all duration-400">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-river to-moss rounded-full flex items-center justify-center">
                  <div className="text-white">{value.icon}</div>
                </div>
                <h3 className="font-[var(--font-display)] text-2xl font-medium text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{value.description}</p>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </Section>

      {/* Quote Section */}
      <section className="py-28 lg:py-36 px-6 lg:px-16 bg-warm relative overflow-hidden">
        <div className="absolute font-[var(--font-display)] text-[30rem] text-stone/10 -top-20 left-1/2 -translate-x-1/2 leading-none pointer-events-none select-none">
          &ldquo;
        </div>
        <AnimatedElement>
          <blockquote className="relative z-10 font-[var(--font-display)] text-[clamp(1.5rem,3.5vw,2.5rem)] font-normal italic text-alpine text-center max-w-[900px] mx-auto leading-relaxed">
            We wish to be a Presbytery that is growing in the love and grace of Jesus Christ, guided by the Holy Spirit. We seek to build our relationship with God through worship, spiritual practices and whole of life witness.
          </blockquote>
        </AnimatedElement>
      </section>

      {/* Team Preview */}
      <Section tag="Our Leadership" title="Key People">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.slice(0, 4).map((member, i) => (
            <AnimatedElement key={member.id} delay={i * 0.1}>
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] group cursor-pointer">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-alpine/95 via-transparent to-transparent flex flex-col justify-end p-6 transition-all duration-400 group-hover:from-alpine/98 group-hover:via-alpine/50">
                  <h4 className="font-[var(--font-display)] text-xl font-medium text-white mb-1">
                    {member.name}
                  </h4>
                  <span className="text-accent text-sm">{member.role}</span>
                  <p className="text-white/70 text-sm mt-3 opacity-0 translate-y-4 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
                    {member.bio}
                  </p>
                </div>
              </div>
            </AnimatedElement>
          ))}
        </div>
        <AnimatedElement delay={0.4} className="mt-10 text-center">
          <Link
            to="/key-people"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-text border-2 border-stone rounded-full text-sm font-medium hover:border-river hover:text-river hover:-translate-y-1 transition-all duration-300 no-underline"
          >
            View All Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedElement>
      </Section>

      {/* Activities Section */}
      <section className="py-20 lg:py-28 px-6 lg:px-16 bg-gradient-to-br from-cream to-white">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedElement className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-river mb-3">
              What We Do
            </p>
            <h2 className="font-[var(--font-display)] text-3xl md:text-4xl font-normal text-alpine">
              Gatherings & Activities
            </h2>
          </AnimatedElement>
          <div className="grid md:grid-cols-3 gap-8">
            <Card
              title="Presbytery Gatherings"
              description="Celebrating together, we meet at least twice a year focusing on resourcing, inspiration and relationship building. Open to all members within Alpine Presbytery."
              icon={<Users />}
              to="/gatherings"
              delay={0}
            />
            <Card
              title="Presbytery Retreats"
              description="Once or twice yearly, we gather in Hanmer Springs to listen to God, share with each other, enjoy creation, and reflect on God's call on our lives."
              icon={<Bell />}
              delay={0.1}
            />
            <Card
              title="Council & Committees"
              description="Behind mission and ministry, our committees work faithfully to support and resource our work, meeting monthly to keep momentum going."
              icon={<Calendar />}
              to="/governance"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 lg:py-36 px-6 lg:px-16 bg-river-deep text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 max-w-[700px] mx-auto">
          <AnimatedElement>
            <p className="text-sm font-semibold tracking-[0.15em] uppercase text-accent mb-3">
              Get Involved
            </p>
            <h2 className="font-[var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-normal text-white mb-5">
              Join Our <em className="italic text-accent">Mission</em>
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Can't find the information you need? We'd love to hear from you and help connect you with our community.
            </p>
            <a
              href="mailto:office@alpinepresbytery.org"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-alpine rounded-full text-sm font-medium hover:bg-accent hover:text-alpine hover:-translate-y-1 transition-all duration-300 no-underline"
            >
              Send Us an Email
              <ArrowRight className="w-4 h-4" />
            </a>
          </AnimatedElement>
        </div>
      </section>
    </>
  )
}
