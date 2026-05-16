import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import AnimatedElement from '../components/ui/AnimatedElement'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you" />

      <Section>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <AnimatedElement>
              <h2 className="font-[var(--font-display)] text-2xl md:text-3xl font-normal text-alpine mb-6">
                Get in Touch
              </h2>
              <p className="text-text-light text-lg leading-relaxed mb-8">
                Can't find the information you need? We'd love to hear from you and help connect you with our community.
              </p>
            </AnimatedElement>
            <AnimatedElement delay={0.1}>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-river/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-river" />
                  </div>
                  <div>
                    <h3 className="font-medium text-alpine mb-1">Email</h3>
                    <a href="mailto:office@alpinepresbytery.org" className="text-text-light hover:text-river transition-colors no-underline">
                      office@alpinepresbytery.org
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-river/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-river" />
                  </div>
                  <div>
                    <h3 className="font-medium text-alpine mb-1">Address</h3>
                    <p className="text-text-light">
                      c/o 2 Macmillan Avenue<br />
                      Cashmere, Christchurch 8022<br />
                      New Zealand
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-river/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-river" />
                  </div>
                  <div>
                    <h3 className="font-medium text-alpine mb-1">Executive Officer</h3>
                    <a href="mailto:executiveofficer@alpinepresbytery.org" className="text-text-light hover:text-river transition-colors no-underline">
                      executiveofficer@alpinepresbytery.org
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedElement>
          </div>

          <AnimatedElement delay={0.2}>
            {submitted ? (
              <div className="bg-white rounded-2xl p-10 shadow-lg text-center">
                <div className="w-16 h-16 bg-moss/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-moss" />
                </div>
                <h3 className="font-[var(--font-display)] text-2xl text-alpine mb-3">Thank You</h3>
                <p className="text-text-light">Your message has been received. We will be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-alpine mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 border border-stone/30 rounded-xl focus:border-river focus:ring-1 focus:ring-river outline-none transition-colors bg-transparent"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-alpine mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 border border-stone/30 rounded-xl focus:border-river focus:ring-1 focus:ring-river outline-none transition-colors bg-transparent"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-alpine mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-stone/30 rounded-xl focus:border-river focus:ring-1 focus:ring-river outline-none transition-colors resize-y bg-transparent"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-alpine text-white rounded-full font-medium hover:bg-river-deep transition-colors cursor-pointer border-none text-sm"
                >
                  Send Message
                </button>
              </form>
            )}
          </AnimatedElement>
        </div>
      </Section>
    </>
  )
}
