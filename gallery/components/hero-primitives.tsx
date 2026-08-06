"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Pause, Play, Sparkles } from "lucide-react"
import type { HeroData, HeroImage } from "@/lib/hero-data"

type HeroProps = { data: HeroData }
type ImageProps = { image: HeroImage; className?: string; priority?: boolean }

function classNames(...classes: Array<string | false | undefined>) { return classes.filter(Boolean).join(" ") }

export function HeroCopy({ data, compact = false }: HeroProps & { compact?: boolean }) {
  const alignmentClass = data.settings.alignment === "center" ? "hero-copy-center" : data.settings.alignment === "right" ? "hero-copy-right" : undefined
  return <div className={classNames("hero-copy reveal-up", alignmentClass, compact && "hero-copy-compact")}>
    <div className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />{data.label}</div>
    <h1>{data.title}</h1>
    <p className="hero-subtitle">{data.subtitle}</p>
    <p className="hero-description">{data.description}</p>
    <div className="hero-actions"><button type="button" className="hero-button hero-button-primary">{data.primaryAction}<ArrowUpRight aria-hidden="true" /></button><button type="button" className="hero-button hero-button-ghost">{data.secondaryAction}</button></div>
  </div>
}

export function Stats({ data }: HeroProps) { return <dl className="hero-stats">{data.stats.map((stat) => <div className="hero-stat" key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl> }

export function ImageTile({ image, className, priority = false }: ImageProps) { return <div className={classNames("image-tile", className)}><img src={image.src} alt={image.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" style={{ objectPosition: image.position }} /><span className="image-sheen" aria-hidden="true" /></div> }

export function MediaFrame({ data, className, image = data.images[0], priority = false }: HeroProps & { className?: string; image?: HeroImage; priority?: boolean }) { return <div className={classNames("media-frame", className)}><ImageTile image={image} priority={priority} /><div className="media-overlay" aria-hidden="true" /><div className="media-grain" aria-hidden="true" /></div> }

export function ImageMosaic({ data, className, count = 5 }: HeroProps & { className?: string; count?: number }) { return <div className={classNames("image-mosaic", className)}>{data.images.slice(0, count).map((image, index) => <ImageTile key={image.src} image={image} priority={index === 0} className={`mosaic-tile mosaic-${index + 1}`} />)}</div> }

export function MiniWindow({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) { return <div className={classNames("mini-window", className)}><div className="window-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>{title}</span><span className="window-menu" aria-hidden="true">•••</span></div>{children}</div> }

export function PlayButton({ label = "Play film" }: { label?: string }) { const [playing, setPlaying] = useState(false); return <button type="button" className={classNames("play-button", playing && "is-playing")} aria-label={playing ? `Pause ${label}` : label} onClick={() => setPlaying((value) => !value)}><span>{playing ? <Pause fill="currentColor" aria-hidden="true" /> : <Play fill="currentColor" aria-hidden="true" />}</span><small>{playing ? "Pause film" : label}</small></button> }

export function FeatureList({ items }: { items: string[] }) { return <ul className="feature-list">{items.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul> }
export function SignalMark() { return <div className="signal-mark"><Sparkles aria-hidden="true" /><span>signal</span></div> }
