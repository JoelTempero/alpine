import type { Grant } from '../types'

export const grants: Grant[] = [
  {
    id: '1',
    slug: 'presbytery-grants',
    title: 'Presbytery Grants',
    description: 'Various grants are available to parishes in the Presbytery to support their mission and ministry.',
    details: [
      'Various grants other than the Alpine Mission Fund are available to parishes in the Presbytery.',
      'Details of the various funds can be found on the Alpine Grants Information Sheet.',
      'Application forms can be downloaded below.',
      'Closing dates for these funds are end of February and August each year.',
    ],
    closingDates: 'End of February and August each year',
  },
  {
    id: '2',
    slug: 'alpine-mission-fund',
    title: 'Alpine Mission Fund – Putea Missioni',
    description: 'Supporting the mission of the Presbyterian Church in the Alpine Presbytery area by providing resources to parishes and to new initiatives.',
    details: [
      'The purpose of the Alpine Mission Fund is to support the mission of the Presbyterian Church in the Alpine Presbytery area by providing resources to parishes and to new initiatives that seek resource support.',
      'This includes Cooperating Ventures that have a Presbyterian component.',
      'Nā tō rourou, nā taku rourou ka ora ai te iwi – With your food basket and my food basket the people will thrive.',
    ],
    closingDates: 'End of February and August each year',
  },
  {
    id: '3',
    slug: 'have-a-go-fund',
    title: 'The \'Have A Go\' Fund',
    description: 'A fund designed to encourage parishes and individuals to try new and innovative approaches to mission and ministry.',
    details: [
      'The \'Have A Go\' Fund is designed to encourage parishes and individuals to try new and innovative approaches to mission and ministry.',
      'This fund provides seed funding for creative initiatives that align with the mission of the Presbytery.',
      'Details of the fund criteria can be found on the Alpine Grants Information Sheet.',
      'Closing dates for these funds are end of February and August each year.',
    ],
    closingDates: 'End of February and August each year',
  },
  {
    id: '4',
    slug: 'andrew-norton-scholarship',
    title: 'The Andrew Norton Scholarship',
    description: 'Supporting young people in the Alpine Presbytery in formal leadership formation, established in loving memory of Very Rev Andrew Norton (1958–2019).',
    details: [
      'The Andrew Norton Young Leaders Scholarship was established in 2020 in the loving memory of Very Rev Andrew Norton (1958–2019), past Moderator, and a creative and innovative leader in the Presbyterian Church of Aotearoa New Zealand.',
      'This fund supports young people in the Alpine Presbytery in formal leadership formation.',
      'Eligible activities include: study (undergraduate, post-graduate) in areas of innovation, leadership or theology that have potential to inform church and faith formation; research project expenses in areas of innovation in local church life; approved conferences, including conference fees and travel expenses exploring innovation in local church life; and artistic development that contributes to the life and worship of the church.',
      'Applicants are asked to share: Your story – Your plan – What church you are part of and what you get up to in it – Why you think you would be worthy of being a recipient.',
      'Innovative applications are encouraged!',
    ],
  },
]

export function getGrantBySlug(slug: string): Grant | undefined {
  return grants.find(g => g.slug === slug)
}
