import { FileText } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function Newsletters() {
  return (
    <>
      <PageHero title="Newsletters" subtitle="Stay up to date with the latest from Alpine Presbytery" />

      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-8">
              Alpine Presbytery sends out regular newsletters to keep our community informed about events, activities, and news from across the Presbytery. Newsletters are distributed via email to parish contacts and ministry leaders.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-river/10 rounded-xl flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-river" />
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-medium text-alpine mb-2">
                    Subscribe to Our Newsletter
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    To receive our newsletters, please contact the Presbytery office.
                  </p>
                  <a
                    href="mailto:office@alpinepresbytery.org"
                    className="inline-flex items-center gap-2 text-river hover:text-river-deep transition-colors no-underline text-sm font-medium"
                  >
                    office@alpinepresbytery.org
                  </a>
                </div>
              </div>
            </div>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
