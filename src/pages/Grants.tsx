import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'
import { grants } from '../data/grants'

export default function Grants() {
  return (
    <>
      <PageHero
        title="Presbytery Grants"
        subtitle="Supporting mission and ministry across our region"
      />

      <Section>
        <AnimatedElement>
          <p className="text-lg text-text-light leading-relaxed mb-8 max-w-3xl">
            Various grants are available to parishes in the Presbytery to support their mission and ministry. Details of the various funds can be found on the Alpine Grants Information Sheet. Closing dates for these funds are end of February and August each year.
          </p>
        </AnimatedElement>
        <div className="grid md:grid-cols-2 gap-8">
          {grants.map((grant, i) => (
            <AnimatedElement key={grant.id} delay={i * 0.1}>
              <Link
                to={`/${grant.slug}`}
                className="group block bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 no-underline"
              >
                <div className="w-12 h-12 bg-river/10 rounded-xl flex items-center justify-center mb-5">
                  <FileText className="w-6 h-6 text-river" />
                </div>
                <h3 className="font-[var(--font-display)] text-xl font-medium text-alpine mb-3">
                  {grant.title}
                </h3>
                <p className="text-text-light text-sm leading-relaxed mb-4">
                  {grant.description}
                </p>
                {grant.closingDates && (
                  <p className="text-xs text-stone mb-4">
                    Closing dates: {grant.closingDates}
                  </p>
                )}
                <span className="inline-flex items-center gap-2 text-river text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </AnimatedElement>
          ))}
        </div>
      </Section>
    </>
  )
}
