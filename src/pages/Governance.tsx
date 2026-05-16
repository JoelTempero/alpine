import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function Governance() {
  return (
    <>
      <PageHero title="Governance" subtitle="How our Presbytery is structured and governed" />
      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              Alpine Presbytery operates under the governance structures of the Presbyterian Church of Aotearoa New Zealand. Our Presbytery Council oversees the work between Gatherings, with various committees supporting different areas of ministry.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">Council</h2>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              The Presbytery Council meets monthly to oversee the ongoing work of the Presbytery between Gatherings. It is chaired by the Moderator and includes representatives from across the Presbytery.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.2}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">Committees</h2>
            <p className="text-text-light text-lg leading-relaxed">
              Behind mission and ministry, our committees work faithfully to support and resource our work. These committees operate in areas including finance, property, ministry settlements, and pastoral care.
            </p>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
