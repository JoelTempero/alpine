import AnimatedElement from './AnimatedElement'

interface PageHeroProps {
  title: string
  subtitle?: string
  image?: string
}

export default function PageHero({ title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative min-h-[40vh] flex items-end pb-16 pt-32 overflow-hidden">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            role="presentation"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-alpine/90 via-alpine/50 to-alpine/20" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-alpine via-river-deep to-alpine" />
      )}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-16 w-full">
        <AnimatedElement>
          <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-lg md:text-xl text-white/80 max-w-2xl font-[var(--font-display)]">
              {subtitle}
            </p>
          )}
        </AnimatedElement>
      </div>
    </section>
  )
}
