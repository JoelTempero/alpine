import { useLocation } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

const seasonalContent: Record<string, { title: string; subtitle: string; paragraphs: string[] }> = {
  lent: {
    title: 'Lent',
    subtitle: 'Resources for the season of Lent',
    paragraphs: [
      'Lent is a season of reflection and preparation leading up to Easter. Alpine Presbytery provides resources for parishes and individuals during this important time in the church calendar.',
      'Resources for Lent include worship materials, devotional guides, and study resources that are shared through our newsletters and at Presbytery Gatherings.',
      'Contact the Presbytery office for the latest Lenten resources available for your parish.',
    ],
  },
  advent: {
    title: 'Advent',
    subtitle: 'Resources for the Advent season',
    paragraphs: [
      'Advent is a season of expectation and preparation as we look forward to celebrating the birth of Jesus Christ. Alpine Presbytery shares resources for this special time.',
      'Our Advent resources include worship materials, devotional readings, and creative ideas for parishes to use during the season.',
      'These resources are made available through our newsletters and social media channels.',
    ],
  },
  matariki: {
    title: 'Matariki',
    subtitle: 'Celebrating the Māori New Year',
    paragraphs: [
      'Matariki is the Māori New Year, celebrated when the Matariki star cluster rises in midwinter. It is a time of remembrance, celebrating the present, and looking to the future.',
      'Alpine Presbytery provides resources for parishes to engage with Matariki, including worship materials and ideas for connecting faith with this significant cultural celebration.',
      'We encourage our parishes to find meaningful ways to observe Matariki as part of their commitment to biculturalism and to honouring Te Tiriti o Waitangi.',
    ],
  },
}

export default function SeasonalPage() {
  const location = useLocation()
  const season = location.pathname.replace('/', '')
  const content = seasonalContent[season]

  if (!content) {
    return (
      <>
        <PageHero title="Page Not Found" />
        <Section>
          <p className="text-text-light text-lg">The page you are looking for could not be found.</p>
        </Section>
      </>
    )
  }

  return (
    <>
      <PageHero title={content.title} subtitle={content.subtitle} />
      <Section>
        <div className="max-w-3xl">
          {content.paragraphs.map((p, i) => (
            <AnimatedElement key={i} delay={i * 0.1}>
              <p className="text-text-light text-lg leading-relaxed mb-6">{p}</p>
            </AnimatedElement>
          ))}
        </div>
      </Section>
    </>
  )
}
