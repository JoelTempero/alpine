import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import AnimatedElement from './AnimatedElement'

interface CardProps {
  title: string
  description: string
  to?: string
  icon?: React.ReactNode
  delay?: number
  className?: string
}

export default function Card({ title, description, to, icon, delay = 0, className = '' }: CardProps) {
  const content = (
    <div className={`bg-white rounded-2xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)] relative overflow-hidden group ${className}`}>
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-river to-moss scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />
      {icon && (
        <div className="w-14 h-14 bg-warm rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-river [&>svg]:w-6 [&>svg]:h-6 [&>svg]:text-river [&>svg]:transition-colors [&>svg]:duration-300 group-hover:[&>svg]:text-white">
          {icon}
        </div>
      )}
      <h3 className="font-[var(--font-display)] text-xl font-medium text-alpine mb-3">{title}</h3>
      <p className="text-sm text-text-light leading-relaxed">{description}</p>
      {to && (
        <div className="mt-5 flex items-center gap-2 text-river text-sm font-medium">
          Learn more
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      )}
    </div>
  )

  return (
    <AnimatedElement delay={delay}>
      {to ? (
        <Link to={to} className="block no-underline">
          {content}
        </Link>
      ) : (
        content
      )}
    </AnimatedElement>
  )
}
