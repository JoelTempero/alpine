import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function Reports() {
  return (
    <>
      <PageHero title="Reports" subtitle="Presbytery reports and documentation" />
      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              Reports from Presbytery Gatherings, Council meetings, and committees are made available to parish contacts. These reports document the decisions, discussions, and activities of the Presbytery.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <p className="text-text-light text-lg leading-relaxed">
              For access to specific reports, please contact the Presbytery office at{' '}
              <a href="mailto:office@alpinepresbytery.org" className="text-river hover:text-river-deep transition-colors no-underline">
                office@alpinepresbytery.org
              </a>.
            </p>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
