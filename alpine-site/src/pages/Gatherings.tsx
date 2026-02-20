import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function Gatherings() {
  return (
    <>
      <PageHero
        title="Gatherings"
        subtitle="Coming together for resourcing, inspiration and relationship building"
      />

      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              Celebrating together, we meet at least twice a year focusing on resourcing, inspiration and relationship building. Open to all members within Alpine Presbytery.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">
              Presbytery Gatherings
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              Our main gatherings are typically held in May and September/October. These are times for worship, discussion, decision-making and mutual encouragement.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.2}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">
              Presbytery Retreats
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              Once or twice yearly, we gather in Hanmer Springs to listen to God, share with each other, enjoy creation, and reflect on God's call on our lives.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.3}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">
              Special Services
            </h2>
            <p className="text-text-light text-lg leading-relaxed">
              Throughout the year we hold special services including ordination and induction services, and services marking significant moments in the life of the Presbytery.
            </p>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
