import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

const events = [
  { date: 'February', title: 'Grant Applications Close', description: 'Closing date for Alpine Mission Fund, Have A Go Fund, and other Presbytery grants.' },
  { date: 'March', title: 'Council Meeting', description: 'Regular Council meeting to discuss Presbytery business and planning.' },
  { date: 'May', title: 'Presbytery Gathering', description: 'Our main gathering, focusing on resourcing, inspiration and relationship building.' },
  { date: 'June', title: 'Matariki', description: 'Celebrating the Māori New Year with worship and reflection.' },
  { date: 'August', title: 'Grant Applications Close', description: 'Second closing date for Alpine Mission Fund, Have A Go Fund, and other Presbytery grants.' },
  { date: 'September', title: 'Presbytery Gathering', description: 'Second gathering of the year for resourcing and connection.' },
  { date: 'November/December', title: 'Advent', description: 'Resources and services for the Advent season.' },
  { date: 'Ongoing', title: 'Retreats in Hanmer Springs', description: 'Once or twice yearly retreat gatherings to listen to God and reflect together.' },
]

export default function KeyDates() {
  return (
    <>
      <PageHero title="Key Dates" subtitle="Important dates for our Presbytery calendar" />

      <Section>
        <div className="max-w-3xl">
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-river/20" />
            <div className="space-y-8">
              {events.map((event, i) => (
                <AnimatedElement key={i} delay={i * 0.05}>
                  <div className="flex gap-6 pl-4">
                    <div className="relative">
                      <div className="w-3 h-3 bg-river rounded-full mt-2 -ml-[7px]" />
                    </div>
                    <div className="pb-2">
                      <span className="text-river text-sm font-semibold uppercase tracking-wider">
                        {event.date}
                      </span>
                      <h3 className="font-[var(--font-display)] text-xl font-medium text-alpine mt-1 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-text-light text-sm leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </AnimatedElement>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
