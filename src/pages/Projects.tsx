import { Link, useSearchParams } from 'react-router-dom'
import type { ProjectCategory, ProjectEntry, ProjectStatus } from '../types'
import { projectPhoto } from '../lib/projectPhotos'
import { postForProject } from '../posts'
import { courseAnchor, PRIVATE_CODE_NOTE } from './Coursework'

/** How each status reads on a card: plain words, no color coding. */
export const STATUS_LABEL: Record<ProjectStatus, string> = {
  'completed':   'Completed',
  'in-progress': 'In progress',
  'deployed':    'Deployed · maintaining',
  'archived':    'Archived',
}

type Filter = 'all' | ProjectCategory

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all',      label: 'All' },
  { value: 'robotics', label: 'Robotics' },
  { value: 'software', label: 'Software' },
]

// The filter lives in the URL (/projects?filter=software), so a link can open
// the list already filtered, and going back from a project returns to the same
// view. Without the parameter the list falls back to the last filter chosen in
// this tab, so the header's plain /projects link keeps it too. Storage can be
// unavailable (private windows, blocked site data); then that falls back to All.
const FILTER_PARAM = 'filter'
const FILTER_KEY = 'projects-filter'

const asFilter = (v: string | null): Filter | null =>
  FILTERS.some(f => f.value === v) ? (v as Filter) : null

function savedFilter(): Filter {
  try {
    return asFilter(sessionStorage.getItem(FILTER_KEY)) ?? 'all'
  } catch {
    return 'all'
  }
}

/**
 * A project title with its icon, if it has one, right after the name. The
 * icon is pixel art, so it's scaled without smoothing; `size` is a height
 * class relative to the title's font size.
 */
export function TitleWithIcon({ title, icon, size }: { title: string; icon?: string; size: string }) {
  if (!icon) return <>{title}</>
  return (
    <>
      {title}
      <img
        src={icon}
        alt=""
        className={`inline-block w-auto ${size} ml-[0.3em] align-[-0.12em]`}
        style={{ imageRendering: 'pixelated' }}
      />
    </>
  )
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: '17',
    cover: projectPhoto('competition-robot-2026-27', 'card-still.webp'),
    animated: projectPhoto('competition-robot-2026-27', 'card-preview.webp'),
    title: '2026/2027 Competition Robot',
    category: 'robotics',
    date: 'Nov–Dec 2026',
    shortDesc: 'Our VEX competition robot for the 2026/2027 season, built around a tall, string-driven multi-stage lift: first built in early November, then rebuilt from the ground up, drivetrain included, with separate drive ropes after rope slipping on the drive pulley threw off its tension. A rebuild to cut friction is next.',
    tags: ['Mechanical Design', 'VEX', 'Robotics', 'Prototyping'],
    status: 'in-progress',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '13',
    cover: projectPhoto('grubblio', 'card-still.webp'),
    animated: projectPhoto('grubblio', 'card-preview.webp'),
    title: 'grubbl.io',
    category: 'software',
    date: 'Oct–Nov 2026',
    shortDesc: 'A daily food-guessing game at grubbl.io: name the dish from its ingredients, with Wordle-style hints, running on one Cloudflare Worker with a D1 database and optional accounts.',
    tags: ['TypeScript', 'React', 'Cloudflare Workers', 'Cloudflare D1', 'Better Auth'],
    status: 'deployed',
    repoUrl: 'https://github.com/edwurdL/grubblio',
    liveUrl: 'https://grubbl.io',
    // The game's chef-hat favicon, from the grubblio repo's public/favicon.svg.
    icon: projectPhoto('grubblio', 'icon.svg'),
  },
  {
    id: '10',
    // Same clip as its featured card on Home.
    cover: projectPhoto('robot-controls-library', 'test-route-still.webp'),
    animated: projectPhoto('robot-controls-library', 'test-route-preview.webp'),
    title: 'Robot Controls Library',
    category: 'robotics',
    date: 'Oct 2026',
    shortDesc: 'Our team’s own lightweight motion-control library, replacing the public one we’d relied on. It puts what I’ve learned in classes to work, accepts third-party sensors, tunes its own PID gains, and measures its own tracking wheel offsets.',
    tags: ['C++', 'Robotics', 'PID', 'Odometry', 'Embedded'],
    status: 'in-progress',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '3',
    cover: projectPhoto('esp32-sensor-coprocessor', 'card.webp'),
    title: 'ESP32 Sensor Coprocessor for Position Tracking',
    category: 'robotics',
    date: 'Jun 2026, Aug–Oct 2026',
    shortDesc: 'Third-party VL53L1X time-of-flight sensors read over I2C by an ESP32 coprocessor, streamed over serial to the main robot controller, with the goal of validating position tracking. Sensor validation tested; full program and autonomous integration still in progress.',
    tags: ['ESP32', 'I2C', 'Embedded', 'Sensors', 'Robotics'],
    status: 'in-progress',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '1',
    cover: projectPhoto('portfolio-website', 'cover.webp'),
    title: 'Portfolio Website & Self-Hosted Server',
    category: 'software',
    date: 'Jul 2026',
    shortDesc: 'This site, built with React and Tailwind, and the Mac mini at home that serves its photo and projects API.',
    tags: ['React', 'TypeScript', 'Tailwind', 'REST API', 'Self-Hosted'],
    status: 'deployed',
    repoUrl: 'https://github.com/edwurdL/eddieLaiPortfolio',
    liveUrl: '',
  },
  {
    id: '2',
    cover: projectPhoto('medical-census-dashboard', 'dashboard.webp'),
    title: 'Medical Census Analytics Dashboard',
    category: 'software',
    date: 'Jul 2026',
    shortDesc: 'A Tableau dashboard of 400k+ state-wide medical census data points, broken down by demographics and geography, with an ETL pipeline in progress.',
    tags: ['Tableau', 'ETL', 'Data Analytics', 'Data Viz'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    // A folder: smaller VEX parts projects (each with its own date and page)
    // are grouped under it with partOf: '14', so it has no date of its own.
    id: '14',
    title: 'Custom-Manufactured VEX Components',
    category: 'robotics',
    date: '',
    shortDesc: 'Smaller projects replacing stock VEX parts with custom-manufactured ones, to cut costs, improve performance, and give us more control over geometry.',
    tags: ['Mechanical Design', 'CAD', 'Manufacturing', 'Laser Cutting', 'Prototyping', 'VEX'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '4',
    partOf: '14',
    cover: projectPhoto('vex-robot-structures', 'card-still.webp'),
    animated: projectPhoto('vex-robot-structures', 'card-preview.webp'),
    title: 'Custom-Manufactured VEX Robot Structures',
    category: 'robotics',
    date: 'Dec 2025 – May 2026',
    shortDesc: 'Laser-cut sheet plastic and metal structural parts for VEX competition robots, including a robot I designed and built, taken from an ABS prototype to a production version in polypropylene and aluminum.',
    tags: ['Mechanical Design', 'CAD', 'Laser Cutting', 'Manufacturing', 'VEX'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '15',
    partOf: '14',
    cover: projectPhoto('sheet-metal-intake', 'card.webp'),
    title: 'Unibody Sheet Metal Intake',
    category: 'robotics',
    date: 'Mar–Apr 2026',
    shortDesc: 'An intake bent from a single sheet of metal instead of built from multiple pieces, with the geometry verified in polycarbonate first, then moved from 6061 aluminum, which cracked when bent, to 5052.',
    tags: ['Sheet Metal', 'Mechanical Design', 'Manufacturing', 'VEX'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '16',
    partOf: '14',
    cover: projectPhoto('molded-wheels', 'card.webp'),
    title: 'Molded Silicone Compression Wheels',
    category: 'robotics',
    // TODO: date. The photos were all taken Dec 3, 2026, long after the work.
    date: '',
    shortDesc: 'Compression wheels molded from platinum-cure silicone in 3D-printed molds instead of bought from VEX, cutting costs and allowing custom-shaped wheels, with the molds moved from TPU to PLA and slimmed to thin walls.',
    tags: ['Mold Design', 'CAD', '3D Printing', 'Silicone Casting', 'VEX'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    // EECS 482 assignments, grouped into one card that links to the course on
    // the Coursework page rather than four cards with no write-ups.
    id: '482',
    title: 'Operating Systems Projects (EECS 482)',
    category: 'software',
    date: 'Jan–Apr 2026',
    shortDesc: 'Four EECS 482 projects in C++: a multithreaded pizza delivery program, a thread library, a virtual memory pager, and a multithreaded network file server.',
    tags: ['C++', 'Operating Systems', 'Concurrency', 'Virtual Memory', 'File Systems', 'Networking'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
    course: 'EECS 482',
  },
  {
    id: '12',
    partOf: '14',
    cover: projectPhoto('custom-omni-wheels', '6-lineup.webp'),
    title: 'Custom Ball-Bearing Omni Wheels',
    category: 'robotics',
    date: 'Dec 2024 – Aug 2025',
    shortDesc: 'Ball-bearing omni wheels for VEX to cut rotational friction, iterated from a fully custom clamshell wheel to a hybrid of stock VEX wheels with lightweight bearing adapters.',
    tags: ['Mechanical Design', 'VEX', 'Robotics', 'Prototyping'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '11',
    cover: projectPhoto('leap-hand-rl', 'card-still.webp'),
    animated: projectPhoto('leap-hand-rl', 'card-preview.webp'),
    title: 'LEAP Hand Reinforcement Learning',
    category: 'robotics',
    date: 'Jun–Jul 2024',
    shortDesc: 'A summer project to learn Linux by recreating the LEAP Hand reinforcement learning setup on ROS 2, debugging the wiring and code until training and testing ran on the real hand.',
    tags: ['Linux', 'ROS 2', 'Python', 'Reinforcement Learning', 'Robotics'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: '9',
    cover: projectPhoto('cr10-upgrade', 'IMG_6159.webp'),
    title: 'CR-10 Controller & Firmware Overhaul',
    category: 'robotics',
    date: 'Dec 2023',
    shortDesc: 'After a bad firmware flash bricked a Creality CR-10’s stock board, rebuilt it around a BTT SKR 3 with new stepper drivers, a TFT35 E3 touchscreen, and BLTouch auto bed leveling, running a custom Marlin build.',
    tags: ['3D Printing', 'Marlin', 'Firmware', 'Electronics', 'Hardware'],
    status: 'completed',
    repoUrl: '',
    liveUrl: '',
  },
]

/** The projects grouped under a folder project, in list order (newest first). */
export function projectsIn(folderId: string): ProjectEntry[] {
  return PROJECTS.filter(p => p.partOf === folderId)
}

/** What a card or preview says in place of status: a folder counts its projects instead. */
export function statusLine(p: ProjectEntry): string {
  const inside = projectsIn(p.id)
  if (inside.length) return `Folder · ${inside.length} project${inside.length === 1 ? '' : 's'}`
  return p.course ? 'Coursework' : STATUS_LABEL[p.status]
}

/**
 * One project's card, as shown on the Projects page and on a folder's page.
 * Projects with a post open their own page, coursework links to its course,
 * and the rest are a plain card.
 */
export function ProjectCard({ p }: { p: ProjectEntry }) {
  const post = postForProject(p.id)
  const to = post ? `/projects/${post.slug}` : p.course && `/coursework#${courseAnchor(p.course)}`
  const inside = projectsIn(p.id)

  const card = (
    <>
      <div className="mb-5 aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {inside.length ? (
          // A folder shows the covers of what's inside it, tiled.
          <div className={`h-full grid gap-px ${inside.length > 1 ? 'grid-cols-2' : ''} ${
            inside.length > 2 ? 'grid-rows-[repeat(2,minmax(0,1fr))]' : 'grid-rows-[minmax(0,1fr)]'
          }`}>
            {inside.slice(0, 4).map(c => c.cover && (
              <img
                key={c.id}
                src={c.cover}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full min-h-0 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            ))}
          </div>
        ) : p.cover ? (
          // A clip plays where there is one; visitors who asked for
          // reduced motion get its still frame instead. Clips keep their
          // whole frame (many are portrait phone video); photos fill.
          <picture>
            {p.animated && <source srcSet={p.cover} media="(prefers-reduced-motion: reduce)" />}
            <img
              src={p.animated ?? p.cover}
              alt=""
              loading="lazy"
              decoding="async"
              className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
                p.animated ? 'object-contain' : 'object-cover'
              }`}
            />
          </picture>
        ) : (
          // No photo (coursework has none to show): the name, set large, stands in.
          <p className="h-full flex items-end p-6 font-serif text-5xl tracking-tight text-zinc-400 dark:text-zinc-500">
            {p.course ?? p.title}
          </p>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="text-zinc-900 dark:text-zinc-100">{statusLine(p)}</span>
        <span className="text-zinc-500 dark:text-zinc-400 tabular-nums whitespace-nowrap">{p.date}</span>
      </div>
      <h2 className="mt-2 font-serif text-[1.65rem] leading-tight tracking-tight text-zinc-900 dark:text-zinc-100 text-balance">
        <span className={to ? 'decoration-1 underline-offset-4 group-hover:underline' : ''}>
          <TitleWithIcon title={p.title} icon={p.icon} size="h-[0.8em]" />
        </span>
      </h2>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">{p.shortDesc}</p>
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        {p.tags.join(', ')}
        {/* Says outright that the missing repo link is on purpose. */}
        {p.course && <><br />{PRIVATE_CODE_NOTE}.</>}
      </p>
    </>
  )

  return to ? (
    <Link to={to} className="group block">{card}</Link>
  ) : (
    <div>{card}</div>
  )
}

/** Projects grouped into a folder show on its page, not in the main list. */
const TOP_LEVEL = PROJECTS.filter(p => !p.partOf)

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const filter = asFilter(params.get(FILTER_PARAM)) ?? savedFilter()
  const inFilter = (f: Filter) => (f === 'all' ? TOP_LEVEL : TOP_LEVEL.filter(p => p.category === f))
  const projects = inFilter(filter)

  const chooseFilter = (f: Filter) => {
    try { sessionStorage.setItem(FILTER_KEY, f) } catch { /* not remembered; fine */ }
    // Replace rather than push, so flipping filters doesn't fill the back button.
    setParams(f === 'all' ? {} : { [FILTER_PARAM]: f }, { replace: true })
  }

  return (
    <main className="frame pt-14 pb-20 sm:pt-20">
      <header className="mb-10 sm:mb-14 pb-5 border-b border-zinc-900 dark:border-zinc-100 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h1 className="font-serif text-5xl sm:text-6xl tracking-tight text-zinc-900 dark:text-zinc-100">Projects</h1>
          <p className="mt-3 text-zinc-500 dark:text-zinc-400">Things I’ve built, newest first.</p>
        </div>

        <div role="group" aria-label="Filter projects" className="flex gap-6 text-sm">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => chooseFilter(f.value)}
              aria-pressed={filter === f.value}
              className={`py-1 cursor-pointer transition-colors ${
                filter === f.value
                  ? 'text-zinc-900 dark:text-zinc-100 underline decoration-1 underline-offset-[6px]'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              {f.label} <span className="tabular-nums text-zinc-500 dark:text-zinc-400">{inFilter(f.value).length}</span>
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>

      <p className="mt-16 border-t border-zinc-200 dark:border-zinc-800 pt-5 text-sm text-zinc-500 dark:text-zinc-400">
        More to be added soon.
      </p>
    </main>
  )
}
