import type { Project } from './types'
import swipitPreview from '../assets/swipit-preview.jpg'

export const projects: Project[] = [
  {
    id: 'swipit',
    number: '01',
    title: 'Swipit',
    category: 'Entrepreneurship / Product Development',
    role: 'Founder',
    status: 'Live',
    description:
      'Swipit picks the best card, coupon and cashback for every flight, hotel and purchase. As its founder I get to take an idea from a rough thought to a live product — deciding what to build, shipping it, and improving it as I learn.',
    points: [
      'Turning a real everyday problem into a working product',
      'Experimenting, shipping and iterating in public',
      'Learning product, design and the business side together',
    ],
    tagsLabel: 'Built with',
    tags: ['JavaScript', 'Node.js', 'Express', 'Supabase', 'Razorpay', 'GSAP', 'Vercel'],
    liveUrl: 'https://swipit.in',
    image: { src: swipitPreview, alt: 'Swipit home page: "Every swipe, smarter." over a dark credit card design' },
    featured: true,
  },
  {
    id: 'stocksync',
    number: '02',
    title: 'StockSync AI',
    category: 'AI / Marketplace / Product Concept',
    status: 'Concept',
    description:
      'An AI-powered marketplace concept focused on improving inventory and marketplace experiences through intelligent product workflows. This is a project idea I am planning and developing — not a finished product.',
    points: ['Smarter inventory workflows for sellers', 'AI-assisted product listings and insights', 'Payments planned through Razorpay'],
    tagsLabel: 'Planned stack',
    tags: ['React', 'Vite', 'Node.js', 'Express', 'Supabase', 'Razorpay'],
    visual: 'stocksync',
  },
  {
    id: 'labour',
    number: '03',
    title: 'Labour Market Intelligence & Curriculum Alignment',
    category: 'Hackathon / AI / EdTech',
    status: 'Hackathon concept',
    description:
      'A problem-solving concept for Smart India Hackathon problem statement 134: using labour-market signals to help educational curricula keep up with what industry actually needs.',
    points: [
      'Understanding industry skill requirements',
      'Identifying gaps between education and employment',
      'Exploring data-driven solutions',
      'Connecting academic learning with practical industry needs',
    ],
    tagsLabel: 'Focus areas',
    tags: ['AI', 'Data analysis', 'EdTech', 'SIH PS 134'],
    visual: 'labour',
  },
  {
    id: 'portfolio',
    number: '04',
    title: 'Personal Developer Portfolio',
    category: 'Web Development',
    status: 'In development',
    description:
      'The site you are looking at. A place to show my learning journey, technical interests, projects and experience — and an excuse to play with motion and a lot of attitude.',
    points: ['Responsive from phones to ultra-wide screens', 'Deadpool theme, scroll animations and a dance break', 'Respects reduced-motion settings'],
    tagsLabel: 'Built with',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    visual: 'portfolio',
  },
]
