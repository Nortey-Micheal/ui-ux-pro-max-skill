"use client"

import { ArrowUpRight, Check, Play, Sparkles } from "lucide-react"
import type { HeroData } from "@/lib/hero-data"

type HeroProps = { data: HeroData }

export function HeroCopy({ data, compact = false }: HeroProps & { compact?: boolean }) {
  return <div className={`hero-copy ${data.settings.alignment === "center" ? "hero-copy-center" : data.settings.alignment === "right" ? "hero-copy-right" : ""} ${compact ? "hero-copy-compact" : ""}`}>
    <div className="eyebrow"><span className="eyebrow-dot" />{data.label}</div>
    <h1>{data.title}</h1>
    <p className="hero-subtitle">{data.subtitle}</p>
    <p className="hero-description">{data.description}</p>
    <div className="hero-actions"><button className="hero-button hero-button-primary">{data.primaryAction}<ArrowUpRight data-icon="inline-end" /></button><button className="hero-button hero-button-ghost">{data.secondaryAction}</button></div>
  </div>
}

export function Stats({ data }: HeroProps) {
  return <div className="hero-stats">{data.stats.map((stat) => <div className="hero-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
}

export function MediaFrame({ data, className = "" }: HeroProps & { className?: string }) {
  return <div className={`media-frame ${className}`}><img src={data.image} alt="" loading="lazy" /><div className="media-overlay" /><div className="media-grain" /></div>
}

export function MiniWindow({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return <div className={`mini-window ${className}`}><div className="window-bar"><span className="window-dots"><i /><i /><i /></span><span>{title}</span><span className="window-menu">•••</span></div>{children}</div>
}

export function PlayButton({ label = "Play film" }: { label?: string }) {
  return <button className="play-button" aria-label={label}><span><Play fill="currentColor" /></span><small>{label}</small></button>
}

export function FeatureList({ items }: { items: string[] }) {
  return <ul className="feature-list">{items.map((item) => <li key={item}><Check />{item}</li>)}</ul>
}

export function SignalMark() { return <div className="signal-mark"><Sparkles /><span>signal</span></div> }
