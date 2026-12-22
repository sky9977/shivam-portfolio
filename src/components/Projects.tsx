import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { useRef } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { GithubIcon } from './BrandIcons'
import { ContactButton } from './ContactButton'
import { Narrator } from './Narrator'
import { LabourVisual, PortfolioVisual, StockSyncVisual } from './ProjectVisuals'
import { SectionHeading } from './SectionHeading'

const statusStyle: Record<Project['status'], string> = {
  Live: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  Concept: 'bg-comic/10 text-comic border-comic/40',
  'Hackathon concept': 'bg-comic/10 text-comic border-comic/40',
  'In development': 'bg-sky-accent/10 text-sky-accent border-sky-accent/30',
}

function Preview({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])

  if (project.image) {
    return (
      <div ref={ref} className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-ink sm:min-h-[340px]">
        <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 border-b border-white/10 bg-ink/90 px-4 py-2.5 backdrop-blur" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-blood" />
          <span className="h-2.5 w-2.5 rounded-full bg-comic" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="ml-3 rounded-md bg-white/5 px-3 py-0.5 text-xs text-ash">{project.liveUrl?.replace('https://', '')}</span>
        </div>
        <motion.img
          style={{ y, scale: 1.1 }}
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
          width={1200}
          height={750}
          className="absolute inset-0 h-full w-full object-cover object-top pt-10 transition-transform duration-700"
        />
      </div>
    )
  }
  const Visual = { stocksync: StockSyncVisual, labour: LabourVisual, portfolio: PortfolioVisual }[project.visual ?? 'portfolio']
  return (
    <div ref={ref} className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-ink sm:min-h-[340px]">
      <div className="halftone-soft absolute inset-0" aria-hidden />
      <motion.div style={{ y }} className="relative h-full" role="img" aria-label={`Illustration for ${project.title}`}>
        <Visual />
      </motion.div>
    </div>
  )
}

function ProjectCard({ project, i, total, progress, sticky }: { project: Project; i: number; total: number; progress: MotionValue<number>; sticky: boolean }) {
  const targetScale = 1 - (total - 1 - i) * 0.04
  const scale = useTransform(progress, [i / total, 1], [1, sticky ? targetScale : 1])

  return (
    <div className={sticky ? 'sticky top-24 flex h-auto items-start pb-10' : 'pb-8'} style={sticky ? { top: `${96 + i * 24}px` } : undefined}>
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative w-full overflow-hidden rounded-[32px] border bg-ink-2/80 p-5 backdrop-blur-md shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)] transition-colors sm:p-8 lg:p-10 ${
          project.featured ? 'border-blood/50' : 'border-white/10 hover:border-white/25'
        }`}
        aria-labelledby={`p-${project.id}`}
      >
        {project.featured && <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blood/20 blur-[90px]" aria-hidden />}
        <div className="relative grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <span className="stroke-text font-display text-6xl font-black leading-none sm:text-8xl">{project.number}</span>
              <div className="flex flex-wrap justify-end gap-2">
                {project.featured && (
                  <span className="rounded-full bg-blood px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Featured</span>
                )}
                <span className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${statusStyle[project.status]}`}>{project.status}</span>
              </div>
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-blood-light">{project.category}</p>
            <h3 id={`p-${project.id}`} className="mt-2 font-display text-3xl font-black uppercase leading-[0.95] sm:text-5xl">
              {project.title}
            </h3>
            {project.role && <p className="mt-3 text-sm text-ash">Role: <span className="font-semibold text-bone">{project.role}</span></p>}
            <p className="mt-4 leading-relaxed text-ash">{project.description}</p>
            {project.points && (
              <ul className="mt-5 space-y-2">
                {project.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-bone/90">
                    <Check size={16} className="mt-0.5 shrink-0 text-blood-light" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ash">{project.tagsLabel}</p>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium">{t}</li>
                ))}
              </ul>
            </div>
            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <ContactButton href={project.liveUrl} external magnetic icon={<ArrowUpRight size={18} />} ariaLabel={`Visit the ${project.title} website (opens in a new tab)`}>
                    Visit website
                  </ContactButton>
                )}
                {project.githubUrl && (
                  <ContactButton href={project.githubUrl} external variant="ghost" icon={<GithubIcon size={16} />} ariaLabel={`${project.title} source code on GitHub`}>
                    GitHub
                  </ContactButton>
                )}
              </div>
            )}
          </div>
          <Preview project={project} />
        </div>
      </motion.article>
    </div>
  )
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 1024px) and (min-height: 760px)')
  const sticky = desktop && !reduce
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="projects" className="relative py-24 sm:py-32" aria-labelledby="projects-title">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title={<span id="projects-title">Things I&apos;ve been <span className="text-gradient">building</span></span>}
          intro="One live product, a couple of concepts in the works, and this site. Each one is labelled for exactly what it is."
        />
        <div className="mb-10">
          <Narrator rotate={1.5}>Concepts are labelled as concepts. No fake launches were harmed in the making of this section.</Narrator>
        </div>
        <div ref={ref} className="relative">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} i={i} total={projects.length} progress={scrollYProgress} sticky={sticky} />
          ))}
        </div>
      </div>
    </section>
  )
}
