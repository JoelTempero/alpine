import type { NavLink } from '../types'

export const mainNav: NavLink[] = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    path: '/about-us',
    children: [
      { label: 'About Us', path: '/about-us' },
      { label: 'Key People', path: '/key-people' },
      { label: 'Key Dates', path: '/key-dates' },
      { label: 'Governance', path: '/governance' },
    ],
  },
  {
    label: 'Parishes',
    path: '/parishes',
    children: [
      { label: 'Parishes & Ministries', path: '/parishes' },
      { label: 'Map View', path: '/map-view' },
      { label: 'Online Worship', path: '/online-worship' },
    ],
  },
  {
    label: 'Resources',
    path: '/resources',
    children: [
      { label: 'Resources', path: '/resources' },
      { label: 'Newsletters', path: '/newsletters' },
      { label: 'Video Reflections', path: '/video-reflections' },
      { label: 'Children, Youth & Families', path: '/children-youth-families' },
      { label: 'Creation Care', path: '/creation-care' },
      { label: 'Social Media', path: '/social-media' },
    ],
  },
  {
    label: 'Gatherings',
    path: '/gatherings',
    children: [
      { label: 'Gatherings', path: '/gatherings' },
      { label: 'Reports', path: '/reports' },
      { label: 'Special Services', path: '/special-services' },
      { label: 'Lent', path: '/lent' },
      { label: 'Advent', path: '/advent' },
      { label: 'Matariki', path: '/matariki' },
    ],
  },
  {
    label: 'Grants',
    path: '/grants',
    children: [
      { label: 'Presbytery Grants', path: '/grants' },
      { label: 'Alpine Mission Fund', path: '/alpine-mission-fund' },
      { label: 'Have A Go Fund', path: '/have-a-go-fund' },
      { label: 'Andrew Norton Scholarship', path: '/andrew-norton-scholarship' },
    ],
  },
  { label: 'Contact', path: '/contact' },
]
