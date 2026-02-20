export interface NavLink {
  label: string
  path: string
  children?: NavLink[]
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  email?: string
  image: string
}

export interface Activity {
  id: string
  title: string
  description: string
  icon: string
}

export interface Parish {
  name: string
  website?: string
  location: string
}

export interface Grant {
  id: string
  slug: string
  title: string
  description: string
  details: string[]
  closingDates?: string
}

export interface Resource {
  id: string
  slug: string
  title: string
  description: string
  links?: { label: string; url: string }[]
}

export interface Newsletter {
  date: string
  url: string
}
