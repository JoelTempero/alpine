import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'
import { teamMembers } from '../data/team'

export default function KeyPeople() {
  return (
    <>
      <PageHero
        title="Key People"
        subtitle="The leadership and staff who serve our Presbytery"
      />

      <Section>
        <div className="space-y-16">
          {teamMembers.map((member, i) => (
            <AnimatedElement key={member.id} delay={i * 0.05}>
              <div className="grid md:grid-cols-[280px_1fr] gap-8 items-start">
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-[3/4] object-cover rounded-2xl shadow-lg"
                  />
                </div>
                <div className="pt-2">
                  <h2 className="font-[var(--font-display)] text-2xl md:text-3xl font-medium text-alpine mb-1">
                    {member.name}
                  </h2>
                  <p className="text-river font-medium mb-4">{member.role}</p>
                  <p className="text-text-light text-lg leading-relaxed">{member.bio}</p>
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-block mt-4 text-river hover:text-river-deep transition-colors no-underline text-sm"
                    >
                      {member.email}
                    </a>
                  )}
                </div>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </Section>
    </>
  )
}
