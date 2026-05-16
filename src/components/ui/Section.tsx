import AnimatedElement from './AnimatedElement'

interface SectionProps {
  children: React.ReactNode
  className?: string
  tag?: string
  title?: string
  subtitle?: string
  dark?: boolean
}

export default function Section({ children, className = '', tag, title, subtitle, dark = false }: SectionProps) {
  return (
    <section className={`py-20 lg:py-28 px-6 lg:px-16 ${dark ? 'bg-alpine text-white' : ''} ${className}`}>
      <div className="max-w-[1400px] mx-auto">
        {(tag || title) && (
          <AnimatedElement className="mb-12 lg:mb-16">
            {tag && (
              <p className={`text-sm font-semibold tracking-[0.15em] uppercase mb-3 ${dark ? 'text-accent' : 'text-river'}`}>
                {tag}
              </p>
            )}
            {title && (
              <h2 className={`font-[var(--font-display)] text-3xl md:text-4xl lg:text-[2.75rem] font-normal leading-tight ${dark ? 'text-white' : 'text-alpine'}`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`mt-4 text-lg max-w-2xl ${dark ? 'text-white/70' : 'text-text-light'}`}>
                {subtitle}
              </p>
            )}
          </AnimatedElement>
        )}
        {children}
      </div>
    </section>
  )
}
