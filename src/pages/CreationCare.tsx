import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function CreationCare() {
  return (
    <>
      <PageHero title="Creation Care" subtitle="Caring for God's creation" />
      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              As part of our response to the life of God in all creation, Alpine Presbytery encourages parishes and individuals to be good stewards of the environment and to care for the world God has given us.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              Creation care is an integral part of what it means to follow Jesus as Lord. We believe that God's creation is in need of our attention and that the church has a role in promoting environmental stewardship.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.2}>
            <p className="text-text-light text-lg leading-relaxed">
              Resources and initiatives for creation care are shared through our newsletters and at Presbytery Gatherings. Contact the Presbytery office for more information about how your parish can get involved.
            </p>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
