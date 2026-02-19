import { Link } from 'react-router-dom'
import { ArrowRight, Video, BookOpen, Users, Leaf, Globe, FileText } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

const resourceCategories = [
  { title: 'Video Reflections', description: 'Video resources for worship and reflection.', icon: <Video />, to: '/video-reflections' },
  { title: 'Children, Youth & Families', description: 'Resources for children, youth and family ministries.', icon: <Users />, to: '/children-youth-families' },
  { title: 'Creation Care', description: 'Resources for caring for God\'s creation.', icon: <Leaf />, to: '/creation-care' },
  { title: 'Online Worship', description: 'Options for worshipping online across our Presbytery.', icon: <Globe />, to: '/online-worship' },
  { title: 'Newsletters', description: 'Stay up to date with the latest from the Presbytery.', icon: <FileText />, to: '/newsletters' },
  { title: 'Seasonal Resources', description: 'Resources for Lent, Advent, Matariki and other seasons.', icon: <BookOpen />, to: '/advent' },
]

export default function Resources() {
  return (
    <>
      <PageHero title="Resources" subtitle="Tools and resources for parishes and ministries" />

      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resourceCategories.map((resource, i) => (
            <AnimatedElement key={resource.title} delay={i * 0.05}>
              <Link
                to={resource.to}
                className="group block bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 no-underline"
              >
                <div className="w-12 h-12 bg-warm rounded-xl flex items-center justify-center mb-4 transition-colors group-hover:bg-river [&>svg]:w-5 [&>svg]:h-5 [&>svg]:text-river [&>svg]:transition-colors group-hover:[&>svg]:text-white">
                  {resource.icon}
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-medium text-alpine mb-2">{resource.title}</h3>
                <p className="text-text-light text-sm leading-relaxed mb-4">{resource.description}</p>
                <span className="inline-flex items-center gap-2 text-river text-sm font-medium group-hover:gap-3 transition-all">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </AnimatedElement>
          ))}
        </div>
      </Section>
    </>
  )
}
