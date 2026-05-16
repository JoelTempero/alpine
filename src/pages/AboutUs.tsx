import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function AboutUs() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Part of the Presbyterian Church of Aotearoa New Zealand"
        image="https://alpinepresbytery.org/wp-content/uploads/2021/02/shutterstock_741254695-1024x680.jpg"
      />

      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              Alpine Presbytery is a grouping of all former South Island Presbyteries north of the Waitaki River and includes the West Coast UDC. It is part of the Presbyterian Church of Aotearoa New Zealand (PCANZ).
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              Alpine Presbytery provides church oversight and support for the region of the Presbyterian Church of Aotearoa New Zealand that sweeps north of the Waitaki River, through Canterbury and Marlborough and around Tasman, Golden Bay and Westland.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.2}>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              The name "Alpine" unites us—every former Presbytery in our region has mountain ranges within it, with the main divide joining us together. The image of a braided river represents our ministries: unity and diversity, with each "braid" being honoured and cherished.
            </p>
          </AnimatedElement>
        </div>
      </Section>

      <Section dark tag="Our Vision" title="Growing in Love and Grace">
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              We wish to be a Presbytery that is growing in the love and grace of Jesus Christ, guided by the Holy Spirit. We seek to build our relationship with God through worship, spiritual practices and whole of life witness.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              We nurture and resource the life of our communities, churches and ministries, in response to the life of God among us and in all creation.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.2}>
            <p className="text-white/80 text-lg leading-relaxed mb-6">
              We seek to live out our calling as God's children, welcomed by God's giant 'Haere Mai!' From youngest to oldest, people are valued and ministries encouraged.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.3}>
            <p className="text-white/80 text-lg leading-relaxed">
              We respectfully value our unity while celebrating our diversity. Each congregation is well connected, working together for the sake of the Gospel.
            </p>
          </AnimatedElement>
        </div>
      </Section>

      <Section tag="The Braided River" title="Our Identity">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedElement>
            <img
              src="https://alpinepresbytery.org/wp-content/uploads/2021/02/shutterstock_762430138-1024x575.jpg"
              alt="Braided river in the Canterbury plains"
              className="w-full h-[400px] object-cover rounded-3xl shadow-lg"
            />
          </AnimatedElement>
          <div>
            <AnimatedElement delay={0.1}>
              <p className="text-text-light text-lg leading-relaxed mb-6">
                The braided river is a powerful metaphor for our Presbytery. Like the many braids of a Canterbury river, our parishes and ministries flow in different directions while remaining part of the same river system.
              </p>
              <p className="text-text-light text-lg leading-relaxed mb-8">
                Each braid—each community, church, and ministry—is honoured and cherished. Together we flow towards the same destination, united in our faith and purpose.
              </p>
            </AnimatedElement>
            <AnimatedElement delay={0.2}>
              <Link
                to="/key-people"
                className="inline-flex items-center gap-2 text-river font-medium hover:gap-3 transition-all no-underline"
              >
                Meet our team <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedElement>
          </div>
        </div>
      </Section>
    </>
  )
}
