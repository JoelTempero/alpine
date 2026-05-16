import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function VideoReflections() {
  return (
    <>
      <PageHero title="Video Reflections" subtitle="Video resources for worship and reflection" />

      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-8">
              Alpine Presbytery produces video reflections for use in worship and personal devotion. These resources are created by ministers and lay leaders from across our Presbytery.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="font-[var(--font-display)] text-xl font-medium text-alpine mb-3">
                Watch Our Videos
              </h3>
              <p className="text-text-light text-sm leading-relaxed mb-4">
                Our video reflections are shared through our social media channels and newsletter. Contact the Presbytery office for more information.
              </p>
              <a
                href="https://www.facebook.com/alpinepresbytery"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-river hover:text-river-deep transition-colors no-underline text-sm font-medium"
              >
                Visit our Facebook page
              </a>
            </div>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
