import type { LucideIcon } from 'lucide-react'

export type ProjectStatus = 'Live' | 'Concept' | 'In development' | 'Hackathon concept'

export interface Project {
  id: string
  number: string
  title: string
  category: string
  role?: string
  status: ProjectStatus
  description: string
  points?: string[]
  tags: string[]
  /** Label shown above the tags, e.g. "Built with" or "Planned stack" */
  tagsLabel: string
  liveUrl?: string
  /** Only fill this in when a real public repository exists */
  githubUrl?: string
  image?: { src: string; alt: string }
  /** Used when there is no image: picks a custom drawn preview */
  visual?: 'stocksync' | 'labour' | 'portfolio'
  featured?: boolean
}

export type SkillLevel = 'Familiar' | 'Learning' | 'Interest'

export interface Skill {
  name: string
  level: SkillLevel
  note: string
  icon: LucideIcon
}

export interface SkillGroup {
  title: string
  blurb: string
  skills: Skill[]
}

export interface Hackathon {
  id: string
  name: string
  category: string
  participation: string
  /** Leave empty until you know it; the card shows "Date to be added" in dev */
  date: string
  location?: string
  description: string
  takeaways: string[]
}

export interface LearningItem {
  topic: string
  detail: string
  status: 'Practising' | 'Exploring' | 'Up next' | 'Ongoing'
  icon: LucideIcon
}
