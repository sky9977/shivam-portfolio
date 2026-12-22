import type { Hackathon } from './types'

/** To add a hackathon: copy one object, change the text, and add it to the list. */
export const hackathons: Hackathon[] = [
  {
    id: 'hackbriven',
    name: 'HackBriven',
    category: 'Hackathon',
    participation: 'Participant',
    date: '',
    description:
      'Spent the hackathon collaborating with other builders, exploring ideas and learning what it takes to build something under a time limit.',
    takeaways: ['Teamwork under a deadline', 'Turning ideas into something buildable', 'Learning from other teams'],
  },
  {
    id: 'polaris',
    name: 'Hackathon at Polaris School of Technology',
    category: 'Hackathon',
    participation: 'Participant',
    date: '',
    location: 'Polaris School of Technology',
    description:
      'A campus hackathon spent brainstorming, building and learning alongside students who love making things.',
    takeaways: ['Collaborating with new people', 'Learning by building', 'Seeing how other teams solve problems'],
  },
  {
    id: 'sih',
    name: 'Smart India Hackathon — Qualifier Round',
    category: 'National hackathon',
    participation: 'Participant',
    date: '',
    description:
      'Took part in the SIH qualifier round, working on problem statement 134: aligning curricula with labour-market needs.',
    takeaways: ['Working on a real national problem statement', 'Research before building', 'Thinking a solution through end to end'],
  },
  {
    id: 'mercedes-benz',
    name: 'Mercedes-Benz Hackathon',
    category: 'Hackathon',
    participation: 'Participant',
    date: '',
    description:
      'Took part in the Mercedes-Benz hackathon, working with a team on ideas around technology and real-world problems.',
    takeaways: ['Building with a team on a deadline', 'Learning how industry frames problems', 'Pitching an idea clearly'],
  },
]
