import { ExternalLink } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'
import { onlineWorshipOptions } from '../data/parishes'

export default function OnlineWorship() {
  return (
    <>
      <PageHero title="Online Worship Options" subtitle="Join worship from wherever you are" />
      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-8">
              A number of our parishes offer online worship options. Below are links to where you can find online services and resources.
            </p>
          </AnimatedElement>
          <div className="space-y-4">
            {onlineWorshipOptions.map((option, i) => (
              <AnimatedElement key={option.name} delay={i * 0.05}>
                <a
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow no-underline group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-alpine group-hover:text-river transition-colors">{option.name}</h3>
                      {option.note && <p className="text-text-light text-sm mt-1">{option.note}</p>}
                    </div>
                    <ExternalLink className="w-4 h-4 text-stone group-hover:text-river transition-colors shrink-0" />
                  </div>
                </a>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
