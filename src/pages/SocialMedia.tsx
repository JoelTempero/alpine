import { ExternalLink, Facebook } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function SocialMedia() {
  return (
    <>
      <PageHero title="Social Media" subtitle="Connect with us online" />
      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-8">
              Stay connected with Alpine Presbytery through our social media channels. We share news, events, resources and reflections.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <a
              href="https://www.facebook.com/alpinepresbytery"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow no-underline group"
            >
              <div className="w-14 h-14 bg-[#1877F2] rounded-2xl flex items-center justify-center shrink-0">
                <Facebook className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-alpine group-hover:text-river transition-colors text-lg">
                  Facebook
                </h3>
                <p className="text-text-light text-sm mt-1">Follow us on Facebook for the latest updates</p>
              </div>
              <ExternalLink className="w-5 h-5 text-stone group-hover:text-river transition-colors shrink-0" />
            </a>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
