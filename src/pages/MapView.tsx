import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function MapView() {
  return (
    <>
      <PageHero title="Map View" subtitle="Our parishes across the region" />
      <Section>
        <AnimatedElement>
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2392432.3!2d170.5!3d-43.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d2c1e4f3f0f0f0f%3A0x500ef6143a2d700!2sCanterbury%2C%20New%20Zealand!5e0!3m2!1sen!2snz!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Alpine Presbytery Region Map"
            />
          </div>
        </AnimatedElement>
        <AnimatedElement delay={0.1}>
          <p className="text-text-light text-lg leading-relaxed mt-8 max-w-3xl">
            Alpine Presbytery serves the region that sweeps north of the Waitaki River, through Canterbury and Marlborough, around Tasman, Golden Bay and Westland. Our parishes are spread across this diverse and beautiful region.
          </p>
        </AnimatedElement>
      </Section>
    </>
  )
}
