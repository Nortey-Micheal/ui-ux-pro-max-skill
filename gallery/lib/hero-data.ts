export type HeroType = "cinematic" | "editorial" | "bento" | "interface" | "masthead" | "story" | "conversion" | "video"

export type HeroSettings = {
  theme: "dark" | "light" | "gradient" | "brand"
  alignment: "left" | "center" | "right"
  height: "fullscreen" | "large"
}

export type HeroImage = { src: string; alt: string; position?: string }
export type HeroData = {
  heroType: HeroType
  label: string
  title: string
  subtitle: string
  description: string
  primaryAction: string
  secondaryAction: string
  image: string
  images: HeroImage[]
  accent: string
  stats: { value: string; label: string }[]
  settings: HeroSettings
}

const image = (src: string, alt: string, position = "center") => ({
  src: `${src}?auto=format&fit=crop&w=1200&q=84`,
  alt,
  position,
})

const assets = {
  fashion: image("https://images.unsplash.com/photo-1556228578-8c89e6adf883", "Sculptural ceramic object on a neutral shelf", "center"),
  fashionDetail: image("https://images.unsplash.com/photo-1523779917675-b6ed3a42a561", "Softly lit material detail", "center"),
  hands: image("https://images.unsplash.com/photo-1524758631624-e2822e304c36", "Hands working at a studio table", "center"),
  architecture: image("https://images.unsplash.com/photo-1600607687920-4e2a09cf159d", "Warm modern interior with a central staircase", "center"),
  architectureDetail: image("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3", "Architectural detail in warm light", "center"),
  studio: image("https://images.unsplash.com/photo-1556742049-0cfed4f6a45d", "Creative team working around a table", "center"),
  studioWide: image("https://images.unsplash.com/photo-1497366811353-6870744d04b2", "Bright collaborative studio", "center"),
  portrait: image("https://images.unsplash.com/photo-1515886657613-9f3515b0c78f", "Portrait of a person in soft daylight", "center"),
  portraitDetail: image("https://images.unsplash.com/photo-1488426862026-3ee34a7d66df", "Editorial portrait close-up", "center"),
  coast: image("https://images.unsplash.com/photo-1507521933033-8f5f9a55b8d9", "Coastal landscape at blue hour", "center"),
  coastWide: image("https://images.unsplash.com/photo-1500534623283-312aade485b7", "Wide open landscape and road", "center"),
  texture: image("https://images.unsplash.com/photo-1557682250-33bd709cbe85", "Violet and blue abstract material texture", "center"),
  textureLight: image("https://images.unsplash.com/photo-1557683316-973673baf926", "Soft lilac paper texture", "center"),
}

export const heroTypes: { id: HeroType; name: string; kicker: string }[] = [
  { id: "cinematic", name: "Cinematic Product", kicker: "01 / Immersive" },
  { id: "editorial", name: "Editorial Gallery", kicker: "02 / Visual story" },
  { id: "bento", name: "Bento Intelligence", kicker: "03 / Product-led" },
  { id: "interface", name: "Interface Showcase", kicker: "04 / SaaS" },
  { id: "masthead", name: "Brand Masthead", kicker: "05 / Editorial" },
  { id: "story", name: "Interactive Story", kicker: "06 / Narrative" },
  { id: "conversion", name: "Conversion Hero", kicker: "07 / Proof" },
  { id: "video", name: "Video Experience", kicker: "08 / Motion" },
]

const base = (heroType: HeroType, values: Omit<HeroData, "heroType" | "images">, images: HeroImage[]): HeroData => ({ heroType, ...values, images })

export const heroData: Record<HeroType, HeroData> = {
  cinematic: base("cinematic", { label: "Atelier No. 07", title: "Objects with a point of view.", subtitle: "A quieter kind of luxury.", description: "Considered materials, precise silhouettes, and the confidence to leave room for what matters.", primaryAction: "Explore the collection", secondaryAction: "View the film", image: assets.fashion.src, accent: "#d8b25d", stats: [{ value: "24h", label: "Hand finished" }, { value: "4.9/5", label: "Client rating" }], settings: { theme: "dark", alignment: "left", height: "fullscreen" } }, [assets.fashion, assets.fashionDetail, assets.hands, assets.architectureDetail, assets.studio]),
  editorial: base("editorial", { label: "The new issue / 2025", title: "A place to become present.", subtitle: "Notes from the edge of the map.", description: "Architecture, ritual, and the spaces between. An editorial study in living slowly.", primaryAction: "Read the story", secondaryAction: "Browse the archive", image: assets.architecture.src, accent: "#b9674d", stats: [{ value: "03", label: "Field notes" }, { value: "12:48", label: "Read time" }], settings: { theme: "light", alignment: "left", height: "large" } }, [assets.architecture, assets.architectureDetail, assets.studioWide, assets.coastWide, assets.textureLight]),
  bento: base("bento", { label: "Signal / Intelligence", title: "The clearest view of your work.", subtitle: "Make better decisions, sooner.", description: "A focused operating system for teams who want less noise and more momentum.", primaryAction: "Start building", secondaryAction: "See how it works", image: assets.studio.src, accent: "#7c70e5", stats: [{ value: "43%", label: "Less busywork" }, { value: "2.4x", label: "Faster handoffs" }], settings: { theme: "gradient", alignment: "left", height: "large" } }, [assets.studio, assets.studioWide, assets.texture, assets.architecture, assets.hands]),
  interface: base("interface", { label: "Workspace / 2.0", title: "Your ideas, in motion.", subtitle: "A calmer interface for ambitious teams.", description: "Plan, prototype, and ship from one beautifully connected workspace.", primaryAction: "Try it free", secondaryAction: "Watch a demo", image: assets.texture.src, accent: "#a9e4d9", stats: [{ value: "18k", label: "Active teams" }, { value: "99.9%", label: "Uptime" }], settings: { theme: "dark", alignment: "center", height: "large" } }, [assets.texture, assets.textureLight, assets.studio, assets.studioWide, assets.architectureDetail]),
  masthead: base("masthead", { label: "Fieldwork / Est. 1987", title: "The world is still wide.", subtitle: "Go find your edge.", description: "Travel goods for long roads, early trains, and the places you did not plan to find.", primaryAction: "Shop field essentials", secondaryAction: "Our materials", image: assets.coast.src, accent: "#dd9153", stats: [{ value: "37", label: "Countries reached" }, { value: "100%", label: "Traceable materials" }], settings: { theme: "light", alignment: "left", height: "fullscreen" } }, [assets.coast, assets.coastWide, assets.architectureDetail, assets.hands, assets.fashionDetail]),
  story: base("story", { label: "A living archive", title: "Follow the light north.", subtitle: "Chapter one / The departure", description: "A visual journey through the people, weather, and quiet rituals that shape a coast.", primaryAction: "Begin the journey", secondaryAction: "Skip to chapter 02", image: assets.portrait.src, accent: "#e7ad9c", stats: [{ value: "06", label: "Chapters" }, { value: "08:21", label: "Total read" }], settings: { theme: "dark", alignment: "left", height: "fullscreen" } }, [assets.portrait, assets.coast, assets.portraitDetail, assets.coastWide, assets.architectureDetail]),
  conversion: base("conversion", { label: "Loved by 8,000+ founders", title: "Your next best decision is closer than you think.", subtitle: "The operating layer for modern work.", description: "Join the teams turning scattered context into clear, confident action.", primaryAction: "Start your free trial", secondaryAction: "Talk to sales", image: assets.studio.src, accent: "#b8d86c", stats: [{ value: "14 days", label: "Free, no card" }, { value: "4.8/5", label: "Customer score" }], settings: { theme: "brand", alignment: "center", height: "large" } }, [assets.studio, assets.studioWide, assets.textureLight, assets.architecture, assets.hands]),
  video: base("video", { label: "Watch / 02:14", title: "See what a different pace feels like.", subtitle: "Designed for the long view.", description: "Press play for a short film about making less, better, and with intention.", primaryAction: "Play the film", secondaryAction: "Explore the work", image: assets.architecture.src, accent: "#d8b25d", stats: [{ value: "4K", label: "Cinematic capture" }, { value: "02:14", label: "Run time" }], settings: { theme: "dark", alignment: "left", height: "fullscreen" } }, [assets.architecture, assets.coast, assets.architectureDetail, assets.studioWide, assets.portraitDetail]),
}
