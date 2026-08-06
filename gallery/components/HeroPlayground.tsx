"use client"

import { useState } from "react"
import { ChevronDown, Command, Moon, Sun } from "lucide-react"
import { heroData, heroTypes, type HeroType } from "@/lib/hero-data"
import {
  BentoHero,
  CinematicHero,
  ConversionHero,
  EditorialHero,
  InterfaceHero,
  MastheadHero,
  StoryHero,
  VideoHero,
} from "./hero-templates"

const heroComponents = {
  cinematic: CinematicHero,
  editorial: EditorialHero,
  bento: BentoHero,
  interface: InterfaceHero,
  masthead: MastheadHero,
  story: StoryHero,
  conversion: ConversionHero,
  video: VideoHero,
} satisfies Record<HeroType, typeof CinematicHero>

function HeroRenderer({ type }: { type: HeroType }) {
  const Component = heroComponents[type]
  return <Component data={heroData[type]} />
}

function BrandLockup() {
  return (
    <div className="brand-lockup" aria-label="HeroLab home">
      <span className="brand-symbol" aria-hidden="true">✳</span>
      <div>
        <strong>Hero<span>lab</span></strong>
        <small>Template system / v1.0</small>
      </div>
    </div>
  )
}

function Header({ isDark, onToggleTheme }: { isDark: boolean; onToggleTheme: () => void }) {
  const [isPublished, setIsPublished] = useState(false)

  return (
    <header className={`playground-header ${isDark ? "is-dark" : "is-light"}`}>
      <BrandLockup />
      <div className="header-center" aria-label="Current mode">
        <Command aria-hidden="true" />
        <span>Playground</span>
        <i aria-hidden="true" />
        <span className="header-dim">Preview</span>
      </div>
      <div className="header-actions">
        <button type="button" aria-label="Toggle theme" aria-pressed={!isDark} onClick={onToggleTheme}>
          {isDark ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
        </button>
        <button type="button" className={`publish-button ${isPublished ? "is-published" : ""}`} onClick={() => setIsPublished(true)}>
          {isPublished ? "Published" : "Publish"} <span>⌘ ↵</span>
        </button>
      </div>
    </header>
  )
}

function HeroSelector({ selected, onSelect }: { selected: HeroType; onSelect: (type: HeroType) => void }) {
  return (
    <aside className="hero-selector" aria-label="Hero templates">
      <div className="selector-heading">
        <span>Templates</span>
        <small>{heroTypes.length} experiences</small>
      </div>
      <nav aria-label="Choose a hero template">
        {heroTypes.map((hero, index) => (
          <button
            type="button"
            className={`selector-item ${selected === hero.id ? "is-selected" : ""}`}
            key={hero.id}
            onClick={() => onSelect(hero.id)}
            aria-current={selected === hero.id ? "true" : undefined}
          >
            <span className="selector-number">{String(index + 1).padStart(2, "0")}</span>
            <span>
              <small>{hero.kicker}</small>
              <strong>{hero.name}</strong>
            </span>
            <span className="selector-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </nav>
      <div className="selector-footer">
        <span>Inspired by the UI/UX Pro Max design library.</span>
        <Sun aria-hidden="true" />
      </div>
    </aside>
  )
}

function MobileSelector({ selected, onSelect }: { selected: HeroType; onSelect: (type: HeroType) => void }) {
  const [open, setOpen] = useState(false)
  const activeHero = heroData[selected]

  function selectHero(type: HeroType) {
    onSelect(type)
    setOpen(false)
  }

  return (
    <div className="mobile-selector">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-template-options">
        {activeHero.label}
        <ChevronDown aria-hidden="true" />
      </button>
      {open && (
        <nav id="mobile-template-options" className="mobile-options" aria-label="Choose a hero template">
          {heroTypes.map((hero) => (
            <button type="button" key={hero.id} onClick={() => selectHero(hero.id)} aria-current={selected === hero.id ? "true" : undefined}>
              <small>{hero.kicker}</small>
              <strong>{hero.name}</strong>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}

export function HeroPlayground() {
  const [selected, setSelected] = useState<HeroType>("cinematic")
  const [isDark, setIsDark] = useState(true)

  return (
    <div className={`playground ${isDark ? "theme-dark" : "theme-light"}`}>
      <Header isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />
      <MobileSelector selected={selected} onSelect={setSelected} />
      <main className="playground-main">
        <HeroSelector selected={selected} onSelect={setSelected} />
        <section className="hero-preview" aria-label={`${heroData[selected].label} preview`}>
          <div className="preview-toolbar">
            <span><i className="status-dot" aria-hidden="true" />Live preview</span>
            <span>Desktop <span className="toolbar-dim">/ 1260 × 806</span></span>
          </div>
          <HeroRenderer type={selected} />
        </section>
      </main>
    </div>
  )
}
