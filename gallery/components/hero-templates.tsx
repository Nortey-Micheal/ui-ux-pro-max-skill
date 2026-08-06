"use client"

import { useState } from "react"
import { ArrowDown, ArrowRight, BarChart3, ChevronRight, Layers3, LockKeyhole, MousePointer2, Quote, Star, WandSparkles } from "lucide-react"
import type { HeroData } from "@/lib/hero-data"
import { HeroCopy, MediaFrame, MiniWindow, PlayButton, SignalMark, Stats } from "./hero-primitives"

type TemplateProps = { data: HeroData }

const editorialImages = {
  interior: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=80",
  studio: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=80",
}

export function CinematicHero({ data }: TemplateProps) {
  return (
    <section className="template template-cinematic" aria-labelledby="cinematic-title">
      <MediaFrame data={data} className="cinematic-bg" />
      <div className="template-shade" aria-hidden="true" />
      <div className="template-inner">
        <div id="cinematic-title"><HeroCopy data={data} /></div>
        <div className="cinematic-product">
          <MediaFrame data={data} className="product-image" />
          <div className="floating-note note-one"><strong>01</strong><span>Made to last<br />beyond a season</span></div>
          <div className="floating-note note-two"><strong>4.9</strong><span>Client rating<br /><Star aria-hidden="true" /></span></div>
        </div>
        <Stats data={data} />
      </div>
    </section>
  )
}

export function EditorialHero({ data }: TemplateProps) {
  return (
    <section className="template template-editorial" aria-labelledby="editorial-title">
      <div className="editorial-copy">
        <div id="editorial-title"><HeroCopy data={data} compact /></div>
        <div className="editorial-index"><span>Scroll to explore</span><ArrowDown aria-hidden="true" /></div>
      </div>
      <div className="editorial-gallery">
        <MediaFrame data={data} className="editorial-main" />
        <div className="editorial-side editorial-side-top"><img src={editorialImages.interior} alt="Interior detail" loading="lazy" /></div>
        <div className="editorial-side editorial-side-bottom"><img src={editorialImages.studio} alt="Creative studio" loading="lazy" /></div>
        <div className="gallery-caption">No. 04 <span>Light as a material</span></div>
      </div>
    </section>
  )
}

export function BentoHero({ data }: TemplateProps) {
  return (
    <section className="template template-bento" aria-labelledby="bento-title">
      <div className="bento-heading"><div id="bento-title"><HeroCopy data={data} compact /></div><SignalMark /></div>
      <div className="bento-grid">
        <MiniWindow title="Weekly signal" className="bento-main">
          <div className="chart-area"><div className="chart-label">Momentum <strong>+43.8%</strong></div><div className="fake-chart" aria-label="Momentum trend chart"><span /><span /><span /><span /><span /><span /></div></div>
          <div className="window-footer"><span>Last 30 days</span><BarChart3 aria-hidden="true" /></div>
        </MiniWindow>
        <div className="bento-stat"><span>Time returned</span><strong>14.8<span>hrs</span></strong><small>↑ 23% vs last week</small></div>
        <div className="bento-card bento-purple"><Layers3 aria-hidden="true" /><strong>Everything in context.</strong><p>Connect the dots between what happened and what happens next.</p><ArrowRight aria-hidden="true" /></div>
        <div className="bento-card bento-dark"><WandSparkles aria-hidden="true" /><strong>AI, with taste.</strong><p>Useful suggestions that know when to stay quiet.</p><div className="avatar-row"><i /><i /><i /><span>+2.4k teams</span></div></div>
      </div>
    </section>
  )
}

export function InterfaceHero({ data }: TemplateProps) {
  return (
    <section className="template template-interface" aria-labelledby="interface-title">
      <div className="interface-top"><div id="interface-title"><HeroCopy data={data} compact /></div><div className="interface-badge"><span className="live-dot" />Live workspace</div></div>
      <div className="interface-stage"><MiniWindow title="Signal workspace" className="desktop-window"><div className="workspace-grid"><aside><SignalMark /><span className="active-nav">Overview</span><span>Projects</span><span>Signals</span><span>People</span></aside><main><div className="workspace-head"><div><span className="muted-label">Tuesday, April 18</span><h3>Good morning, Maya.</h3></div><div className="workspace-avatar">M</div></div><div className="workspace-cards"><div><span>Open projects</span><strong>12</strong><small>↑ 18% this month</small></div><div><span>Focus time</span><strong>28h</strong><small>↑ 4h this week</small></div></div><div className="workspace-lines"><span /><span /><span /><span /><span /></div></main></div></MiniWindow><div className="interface-orbit orbit-one"><LockKeyhole aria-hidden="true" />Private by design</div><div className="interface-orbit orbit-two"><MousePointer2 aria-hidden="true" />Drag a signal</div></div>
    </section>
  )
}

export function MastheadHero({ data }: TemplateProps) {
  return <section className="template template-masthead" aria-labelledby="masthead-title"><div className="masthead-top"><span className="masthead-logo">FIELDWORK<span>®</span></span><span>Menu <span className="menu-lines">— —</span></span></div><div className="masthead-layout"><div id="masthead-title"><HeroCopy data={data} compact /></div><MediaFrame data={data} className="masthead-image" /></div><div className="masthead-bottom"><span>Built for the outside</span><span>Est. 1987 / Copenhagen</span><Stats data={data} /></div></section>
}

export function StoryHero({ data }: TemplateProps) {
  const [chapter, setChapter] = useState(1)
  const totalChapters = 4

  function changeChapter(direction: number) {
    setChapter((current) => Math.min(totalChapters, Math.max(1, current + direction)))
  }

  return <section className="template template-story" aria-labelledby="story-title"><div className="story-progress" aria-label={`Chapter ${chapter} of ${totalChapters}`}>{Array.from({ length: totalChapters }, (_, index) => <span className={index < chapter ? "progress-active" : ""} key={index} />)}<b>{String(chapter).padStart(2, "0")} / {String(totalChapters).padStart(2, "0")}</b></div><div className="story-layout"><div className="story-copy"><div id="story-title"><HeroCopy data={{ ...data, subtitle: chapter === 1 ? data.subtitle : `Chapter ${chapter} / The return` }} compact /></div><div className="story-controls"><button type="button" aria-label="Previous chapter" onClick={() => changeChapter(-1)} disabled={chapter === 1}>←</button><span>Drag or scroll</span><button type="button" aria-label="Next chapter" onClick={() => changeChapter(1)} disabled={chapter === totalChapters}><ArrowRight aria-hidden="true" /></button></div></div><MediaFrame data={data} className="story-image" /><div className="story-quote"><Quote aria-hidden="true" /><span>“A patient, beautiful reminder to look again.”</span></div></div></section>
}

export function ConversionHero({ data }: TemplateProps) {
  return <section className="template template-conversion" aria-labelledby="conversion-title"><div className="conversion-glow" aria-hidden="true" /><div id="conversion-title"><HeroCopy data={data} compact /></div><div className="proof-row"><div className="proof-avatars" aria-hidden="true"><i /><i /><i /><i /></div><span>Join 8,000+ thoughtful teams</span><div className="proof-stars" aria-label="5 out of 5 stars"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></div></div><div className="conversion-demo"><div className="demo-top"><span>signal / workspace</span><span>Today <ChevronRight aria-hidden="true" /></span></div><div className="demo-body"><div className="demo-sidebar" aria-hidden="true"><span className="active" /><span /><span /><span /></div><div className="demo-content"><span className="muted-label">Your weekly overview</span><h3>Clarity compounds.</h3><div className="demo-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div></div></div></div><div className="conversion-note">14-day free trial. No credit card.</div></section>
}

export function VideoHero({ data }: TemplateProps) {
  return <section className="template template-video" aria-labelledby="video-title"><MediaFrame data={data} className="video-bg" /><div className="video-shade" aria-hidden="true" /><div className="video-top"><span className="video-logo">NORTH / SOUTH</span><span>Menu <span className="menu-lines">— —</span></span></div><div className="video-content"><div id="video-title"><HeroCopy data={data} compact /></div><PlayButton label="Play the film" /></div><div className="video-bottom"><span>02:14 / 04:08</span><div className="video-progress" aria-label="Film progress"><span /></div><span>Sound on</span></div></section>
}
