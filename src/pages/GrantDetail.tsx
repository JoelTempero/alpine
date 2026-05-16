import { useLocation, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'
import { getGrantBySlug } from '../data/grants'

export default function GrantDetail() {
  const location = useLocation()
  const slug = location.pathname.replace('/', '')
  const grant = getGrantBySlug(slug)

  if (!grant) {
    return (
      <>
        <PageHero title="Grant Not Found" />
        <Section>
          <p className="text-text-light text-lg">
            The grant you are looking for could not be found.
          </p>
          <Link to="/grants" className="inline-flex items-center gap-2 text-river mt-4 no-underline">
            <ArrowLeft className="w-4 h-4" /> Back to Grants
          </Link>
        </Section>
      </>
    )
  }

  return (
    <>
      <PageHero title={grant.title} subtitle={grant.description} />

      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <Link
              to="/grants"
              className="inline-flex items-center gap-2 text-river text-sm mb-8 hover:gap-3 transition-all no-underline"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Grants
            </Link>
          </AnimatedElement>
          <div className="space-y-5">
            {grant.details.map((detail, i) => (
              <AnimatedElement key={i} delay={i * 0.05}>
                <p className="text-text-light text-lg leading-relaxed">{detail}</p>
              </AnimatedElement>
            ))}
          </div>
          {grant.closingDates && (
            <AnimatedElement delay={0.3}>
              <div className="mt-8 p-6 bg-river/5 rounded-2xl border border-river/10">
                <p className="text-alpine font-medium">
                  Closing dates: {grant.closingDates}
                </p>
              </div>
            </AnimatedElement>
          )}
        </div>
      </Section>
    </>
  )
}
