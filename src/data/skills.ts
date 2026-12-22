import {
  Atom,
  Braces,
  Brain,
  Code2,
  FileCode2,
  GitBranch,
  FolderGit2,
  Layers,
  Lightbulb,
  Monitor,
  Palette,
  Puzzle,
  Repeat,
  Rocket,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'
import type { LearningItem, SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    blurb: 'Where it started.',
    skills: [
      {
        name: 'Python',
        level: 'Familiar',
        note: 'Beginner — syntax, variables, conditions, loops, functions and recursion.',
        icon: Terminal,
      },
    ],
  },
  {
    title: 'Frontend',
    blurb: 'Making things people can see and click.',
    skills: [
      { name: 'HTML', level: 'Familiar', note: 'Basic knowledge — structure and semantic tags.', icon: FileCode2 },
      { name: 'CSS', level: 'Familiar', note: 'Basic knowledge — styling and layout.', icon: Palette },
      { name: 'React', level: 'Learning', note: 'Learning components, props and state.', icon: Atom },
      { name: 'JavaScript / TypeScript', level: 'Learning', note: 'Learning and exploring the language of the web.', icon: Braces },
    ],
  },
  {
    title: 'Tools & Workflow',
    blurb: 'How the code gets written and saved.',
    skills: [
      { name: 'VS Code', level: 'Familiar', note: 'My everyday editor.', icon: Monitor },
      { name: 'Git', level: 'Learning', note: 'Commits, branches and merging.', icon: GitBranch },
      { name: 'GitHub', level: 'Learning', note: 'Repositories and collaborative workflows.', icon: FolderGit2 },
    ],
  },
  {
    title: 'Other Interests',
    blurb: 'What keeps me curious.',
    skills: [
      { name: 'AI & Generative AI', level: 'Interest', note: 'How models can power useful products.', icon: Brain },
      { name: 'Software Development', level: 'Interest', note: 'Building software that solves real problems.', icon: Code2 },
      { name: 'Product Building', level: 'Interest', note: 'Taking ideas from zero to live — see Swipit.', icon: Rocket },
      { name: 'Problem Solving', level: 'Interest', note: 'Breaking big problems into small steps.', icon: Puzzle },
      { name: 'Web Development', level: 'Interest', note: 'The web as a place to ship ideas fast.', icon: Sparkles },
    ],
  },
]

export const learning: LearningItem[] = [
  { topic: 'Python & problem-solving', detail: 'Practising with exercises every week', status: 'Practising', icon: Terminal },
  { topic: 'Functions & recursion', detail: 'Thinking in smaller sub-problems', status: 'Practising', icon: Repeat },
  { topic: 'Data structures & algorithms', detail: 'A learning interest for the road ahead', status: 'Up next', icon: Layers },
  { topic: 'HTML & CSS', detail: 'Layouts, responsiveness, polish', status: 'Practising', icon: FileCode2 },
  { topic: 'React & modern frontend', detail: 'Components, hooks, motion', status: 'Exploring', icon: Atom },
  { topic: 'Git & GitHub workflows', detail: 'Branches, merges, pull requests', status: 'Exploring', icon: Workflow },
  { topic: 'AI & Generative AI', detail: 'Understanding what models can do', status: 'Exploring', icon: Lightbulb },
  { topic: 'Building practical projects', detail: 'One project at a time', status: 'Ongoing', icon: Rocket },
]
