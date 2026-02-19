import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function ChildrenYouthFamilies() {
  return (
    <>
      <PageHero
        title="Children, Youth & Families"
        subtitle="Resourcing ministries with our youngest members"
      />

      <Section>
        <div className="max-w-3xl">
          <AnimatedElement>
            <p className="text-lg text-text-light leading-relaxed mb-6">
              Alpine Presbytery supports and resources children, youth and family ministries across our parishes. We believe that from youngest to oldest, people are valued and ministries encouraged.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.1}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">
              Youth Worker Support
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-6">
              The Presbytery employs a youth worker support person who provides support and pastoral care to youth workers within the Presbytery. This role ensures that our youth leaders are equipped and encouraged in their important ministry.
            </p>
          </AnimatedElement>
          <AnimatedElement delay={0.2}>
            <h2 className="font-[var(--font-display)] text-2xl font-medium text-alpine mb-4 mt-10">
              Andrew Norton Young Leaders Scholarship
            </h2>
            <p className="text-text-light text-lg leading-relaxed mb-4">
              The Andrew Norton Young Leaders Scholarship supports young people in the Alpine Presbytery in formal leadership formation. This fund was established in 2020 in the loving memory of Very Rev Andrew Norton (1958–2019).
            </p>
            <a
              href="/andrew-norton-scholarship"
              className="inline-flex items-center gap-2 text-river hover:text-river-deep transition-colors no-underline text-sm font-medium"
            >
              Learn more about the scholarship
            </a>
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
