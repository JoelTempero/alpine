import { ExternalLink } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'
import { parishes } from '../data/parishes'

export default function Parishes() {
  const regions = [...new Set(parishes.map((p) => p.location))]

  return (
    <>
      <PageHero
        title="Parishes & Ministries"
        subtitle="Our churches across the Alpine Presbytery region"
      />

      <Section>
        <div className="space-y-12">
          {regions.map((region, i) => (
            <AnimatedElement key={region} delay={i * 0.05}>
              <h3 className="font-[var(--font-display)] text-xl font-medium text-alpine mb-4 pb-2 border-b border-stone/20">
                {region}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {parishes
                  .filter((p) => p.location === region)
                  .map((parish) => (
                    <div
                      key={parish.name}
                      className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <h4 className="font-medium text-alpine mb-1">{parish.name}</h4>
                      {parish.website && (
                        <a
                          href={parish.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-river hover:text-river-deep transition-colors no-underline"
                        >
                          Visit website <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
              </div>
            </AnimatedElement>
          ))}
        </div>
      </Section>
    </>
  )
}
