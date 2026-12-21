import { useMemo, useState, type CSSProperties } from 'react'
import { Markdown } from './Markdown'
import { dayLabel, findDay, roadmap, totalDays, typeLabel, type Day, type DayType, type Phase } from './roadmap'
import { href, useProgress, useRoute } from './state'

/** Sequential ramp: phase colour shifts as you move through the plan. */
const PHASE_COLORS = ['', '#2F8F83', '#3A7DAE', '#4C66C0', '#6A55BC', '#8D48A8', '#A9437A', '#B8862A']
const phaseStyle = (n: number) => ({ '--phase': PHASE_COLORS[n] }) as CSSProperties

type Progress = ReturnType<typeof useProgress>

// The overview file's title, intro, and file table are replaced by the site header and phase nav.
const overviewBody = roadmap.overview.slice(roadmap.overview.indexOf('\n---') + 4).trim()

function Shape({ type }: { type: DayType }) {
  return <span className={`shape shape-${type}`} aria-hidden="true" />
}

function DayMap({ progress, current }: { progress: Progress; current?: number }) {
  return (
    <section className="daymap" aria-label={`Map of all ${totalDays} days`}>
      {roadmap.phases.map((phase) => (
        <div className="daymap-row" key={phase.number} style={phaseStyle(phase.number)}>
          <a className="daymap-label" href={href.phase(phase.number)}>
            <span className="daymap-num">{phase.number}</span>
            {phase.title}
          </a>
          <ol className="daymap-cells">
            {phase.days.flatMap((d) =>
              Array.from({ length: d.end - d.start + 1 }, (_, i) => d.start + i).map((n) => {
                const isDone = progress.done.has(n)
                const state = [
                  isDone ? 'is-done' : '',
                  n === progress.nextDay ? 'is-next' : '',
                  n === current ? 'is-current' : '',
                ].join(' ')
                return (
                  <li key={n}>
                    <a
                      href={href.day(d.start)}
                      className={`cell cell-${d.type} ${state}`}
                      aria-label={`Day ${n}, ${typeLabel[d.type]}: ${d.title}${isDone ? ', done' : ''}`}
                      title={`Day ${n}: ${d.title}`}
                    />
                  </li>
                )
              }),
            )}
          </ol>
        </div>
      ))}
      <ul className="legend" aria-label="Legend">
        <li><Shape type="learn" /> Learn</li>
        <li><Shape type="build" /> Build</li>
        <li><Shape type="capstone" /> Capstone</li>
        <li><Shape type="job" /> Job hunt</li>
        <li><span className="legend-done" aria-hidden="true" /> Done</li>
      </ul>
    </section>
  )
}

function DayRow({ day, progress, style }: { day: Day; progress: Progress; style?: CSSProperties }) {
  const done = progress.isDone(day)
  return (
    <li className={`dayrow ${done ? 'is-done' : ''}`} style={style}>
      <a href={href.day(day.start)} className="dayrow-link">
        <span className="dayrow-num">{dayLabel(day).replace(/^Days? /, '')}</span>
        <Shape type={day.type} />
        <span className="dayrow-title">{day.title}</span>
        <span className="dayrow-type">{typeLabel[day.type]}</span>
      </a>
      <label className="check">
        <input type="checkbox" checked={done} onChange={() => progress.toggle(day)} />
        <span className="visually-hidden">Mark {dayLabel(day)} done</span>
      </label>
    </li>
  )
}

function PhaseView({ phase, progress }: { phase: Phase; progress: Progress }) {
  const regular = phase.days.filter((d) => d.type !== 'capstone')
  const capDays = phase.days.filter((d) => d.type === 'capstone')
  const doneCount = phase.days.reduce((sum, d) => sum + (progress.isDone(d) ? d.end - d.start + 1 : 0), 0)
  const count = phase.days.reduce((sum, d) => sum + d.end - d.start + 1, 0)
  return (
    <article className="phase" style={phaseStyle(phase.number)}>
      <header className="phase-head">
        <p className="phase-kicker">Phase {phase.number}, {phase.range}</p>
        <h1>{phase.title}</h1>
        <p className="phase-progress">{doneCount} of {count} days done</p>
      </header>
      <Markdown>{phase.intro}</Markdown>

      <h2 className="list-heading">Daily plan</h2>
      <ol className="daylist">
        {regular.map((d) => <DayRow key={d.start} day={d} progress={progress} />)}
      </ol>

      {phase.capstone && (
        <section className="capstone" id="capstone">
          <h2>Capstone {phase.capstone.number}: {phase.capstone.title}</h2>
          <p className="capstone-range">{phase.capstone.range}</p>
          <Markdown>{phase.capstone.pitch}</Markdown>
          <ol className="daylist">
            {capDays.map((d) => <DayRow key={d.start} day={d} progress={progress} />)}
          </ol>
          <Markdown>{phase.capstone.footer}</Markdown>
        </section>
      )}

      {phase.extras && <Markdown>{phase.extras}</Markdown>}
      <PhasePager phase={phase.number} />
    </article>
  )
}

function PhasePager({ phase }: { phase: number }) {
  const prev = roadmap.phases.find((p) => p.number === phase - 1)
  const next = roadmap.phases.find((p) => p.number === phase + 1)
  return (
    <nav className="pager" aria-label="Phases">
      {prev ? <a href={href.phase(prev.number)}>Previous: Phase {prev.number}</a> : <span />}
      {next ? <a href={href.phase(next.number)}>Next: Phase {next.number}</a> : <span />}
    </nav>
  )
}

function DayView({ day, progress }: { day: Day; progress: Progress }) {
  const phase = roadmap.phases.find((p) => p.number === day.phase)!
  const prev = findDay(day.start - 1)
  const next = findDay(day.end + 1)
  const done = progress.isDone(day)
  return (
    <article className="day" style={phaseStyle(day.phase)}>
      <header className="day-head">
        <a className="day-phase" href={href.phase(phase.number)}>
          Phase {phase.number}: {phase.title}
        </a>
        <div className="day-title">
          <span className="day-num">{dayLabel(day)}</span>
          <h1>{day.title}</h1>
        </div>
        <p className="day-type"><Shape type={day.type} /> {typeLabel[day.type]} day</p>
        {day.type === 'capstone' && phase.capstone && (
          <p className="day-capstone">
            Part of <a href={href.phase(phase.number)}>Capstone {phase.capstone.number}: {phase.capstone.title}</a>
          </p>
        )}
      </header>

      <Markdown>{day.body}</Markdown>

      <button type="button" className={`done-button ${done ? 'is-done' : ''}`} aria-pressed={done} onClick={() => progress.toggle(day)}>
        {done ? `${dayLabel(day)} done. Undo` : `Mark ${dayLabel(day)} done`}
      </button>

      <nav className="pager" aria-label="Days">
        {prev ? <a href={href.day(prev.start)}>Previous: {dayLabel(prev)}</a> : <span />}
        {next ? <a href={href.day(next.start)}>Next: {dayLabel(next)}</a> : <span />}
      </nav>
    </article>
  )
}

function SearchResults({ query, progress }: { query: string; progress: Progress }) {
  const q = query.trim().toLowerCase()
  const results = roadmap.days.filter((d) => `${d.title}\n${d.body}`.toLowerCase().includes(q))
  return (
    <article className="search-results">
      <h1>{results.length === 0 ? `No days mention “${query.trim()}”` : `${results.length} days mention “${query.trim()}”`}</h1>
      {results.length === 0 && <p>Try a shorter word, such as “RAG”, “Docker”, or “evals”.</p>}
      <ol className="daylist">
        {results.map((d) => (
          <DayRow key={d.start} day={d} progress={progress} style={phaseStyle(d.phase)} />
        ))}
      </ol>
    </article>
  )
}

export default function App() {
  const route = useRoute()
  const progress = useProgress()
  const [query, setQuery] = useState('')
  const doneCount = progress.done.size
  const nextDay = progress.nextDay
  const current = route.name === 'day' ? findDay(route.day) : undefined

  const main = useMemo(() => {
    if (query.trim().length >= 2) return <SearchResults query={query} progress={progress} />
    if (route.name === 'phase') {
      const phase = roadmap.phases.find((p) => p.number === route.phase)
      if (phase) return <PhaseView phase={phase} progress={progress} />
    }
    if (route.name === 'day' && current) return <DayView day={current} progress={progress} />
    if (route.name !== 'home') {
      return (
        <article>
          <h1>That page doesn’t exist</h1>
          <p>Pick a phase from the list, or a day from the map above.</p>
        </article>
      )
    }
    return (
      <article className="overview">
        <Markdown>{overviewBody}</Markdown>
      </article>
    )
  }, [route, progress, query, current])

  return (
    <div className="app">
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-head">
        <div className="site-title">
          <a href={href.home} className="wordmark">
            <span className="wordmark-big">{totalDays} days</span>
            <span className="wordmark-small">to AI engineer</span>
          </a>
          <p className="tagline">Learn one concept, then build with it the next day. Ship a capstone after every phase.</p>
        </div>
        <div className="site-status">
          <p className="status-count">
            <strong>{doneCount}</strong> of {totalDays} days done
          </p>
          <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={totalDays} aria-valuenow={doneCount} aria-label="Days completed">
            <span style={{ width: `${(doneCount / totalDays) * 100}%` }} />
          </div>
          {nextDay ? (
            <a className="continue" href={href.day(findDay(nextDay)!.start)}>
              {doneCount === 0 ? 'Start Day 1' : `Continue with Day ${nextDay}`}
            </a>
          ) : (
            <p className="status-finished">All {totalDays} days done. Time to apply.</p>
          )}
        </div>
      </header>

      <DayMap progress={progress} current={current?.start} />

      <div className="layout">
        <aside className="sidebar">
          <label className="search">
            <span className="visually-hidden">Search days</span>
            <input type="search" placeholder="Search days, e.g. RAG" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <nav aria-label="Phases">
            <ol className="phase-nav">
              <li>
                <a href={href.home} aria-current={route.name === 'home' ? 'page' : undefined} onClick={() => setQuery('')}>
                  How this plan works
                </a>
              </li>
              {roadmap.phases.map((p) => {
                const active = (route.name === 'phase' && route.phase === p.number) || current?.phase === p.number
                return (
                  <li key={p.number} style={phaseStyle(p.number)}>
                    <a href={href.phase(p.number)} aria-current={active ? 'page' : undefined} onClick={() => setQuery('')}>
                      <span className="phase-nav-num">{p.number}</span>
                      <span>
                        {p.title}
                        <small>{p.range}</small>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </nav>
          {doneCount > 0 && (
            <button
              type="button"
              className="reset"
              onClick={() => {
                if (confirm('Clear all progress? This removes every “done” mark saved in this browser.')) progress.reset()
              }}
            >
              Clear progress
            </button>
          )}
        </aside>
        <main id="main">{main}</main>
      </div>
    </div>
  )
}
