import {
  Atom,
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Palette,
  Server,
  Smartphone,
  SquareTerminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import LogoLoop, { type LogoItem } from './LogoLoop'

type TechLogo = {
  name: string
  icon: LucideIcon
}

const technologies: TechLogo[] = [
  { name: 'React', icon: Atom },
  { name: 'JavaScript', icon: Braces },
  { name: 'TypeScript', icon: Code2 },
  { name: 'Node.js', icon: Server },
  { name: 'Databases', icon: Database },
  { name: 'Tailwind CSS', icon: Palette },
  { name: 'Git', icon: GitBranch },
  { name: 'Cloud', icon: Cloud },
  { name: 'Mobile', icon: Smartphone },
  { name: 'CLI', icon: SquareTerminal },
  { name: 'APIs', icon: Workflow },
  { name: 'Frontend', icon: Layers },
]

const techLogos: LogoItem[] = technologies.map(({ name, icon: Icon }) => ({
  node: (
    <div className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 text-zinc-300 shadow-sm shadow-black/20">
      <Icon className="h-7 w-7 text-white" strokeWidth={1.7} aria-hidden="true" />
      <span className="text-base font-medium leading-none whitespace-nowrap">{name}</span>
    </div>
  ),
  title: name,
  ariaLabel: name,
}))

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">Skills</p>
        <h2 className="text-4xl font-bold mb-12">Tecnologías que manejo</h2>

        <div className="w-full overflow-hidden">
          <LogoLoop
            logos={techLogos}
            speed={80}
            direction="left"
            logoHeight={48}
            gap={48}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#0b0b0b"
            ariaLabel="Tecnologías que manejo"
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
