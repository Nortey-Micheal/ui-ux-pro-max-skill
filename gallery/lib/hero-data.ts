export type HeroType = "cinematic" | "editorial" | "bento" | "interface" | "masthead" | "story" | "conversion" | "video"

export type HeroSettings = { theme: "dark" | "light" | "gradient" | "brand"; alignment: "left" | "center" | "right"; height: "fullscreen" | "large" }

export type HeroData = {
  heroType: HeroType
  label: string
  title: string
  subtitle: string
  description: string
  primaryAction: string
  secondaryAction: string
  image: string
  accent: string
  stats: { value: string; label: string }[]
  settings: HeroSettings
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

const images = {
  fashion: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1400&q=85",
  architecture: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
  studio: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
  portrait: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85",
  coast: "https://images.unsplash.com/photo-1507521933033-8f5f9a55b8d9?auto=format&fit=crop&w=1400&q=85",
  texture: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1400&q=85",
}

export const heroData: Record<HeroType, HeroData> = {
  cinematic: { heroType: "cinematic", label: "Atelier No. 07", title: "Objects with a point of view.", subtitle: "A quieter kind of luxury.", description: "Considered materials, precise silhouettes, and the confidence to leave room for what matters.", primaryAction: "Explore the collection", secondaryAction: "View the film", image: images.fashion, accent: "#e9c46a", stats: [{ value: "24h", label: "Hand finished" }, { value: "4.9/5", label: "Client rating" }], settings: { theme: "dark", alignment: "left", height: "fullscreen" } },
  editorial: { heroType: "editorial", label: "The new issue / 2025", title: "A place to become present.", subtitle: "Notes from the edge of the map.", description: "Architecture, ritual, and the spaces between. An editorial study in living slowly.", primaryAction: "Read the story", secondaryAction: "Browse the archive", image: images.architecture, accent: "#cf6b4f", stats: [{ value: "03", label: "Field notes" }, { value: "12:48", label: "Read time" }], settings: { theme: "light", alignment: "left", height: "large" } },
  bento: { heroType: "bento", label: "Signal / Intelligence", title: "The clearest view of your work.", subtitle: "Make better decisions, sooner.", description: "A focused operating system for teams who want less noise and more momentum.", primaryAction: "Start building", secondaryAction: "See how it works", image: images.studio, accent: "#8ecae6", stats: [{ value: "43%", label: "Less busywork" }, { value: "2.4x", label: "Faster handoffs" }], settings: { theme: "gradient", alignment: "left", height: "large" } },
  interface: { heroType: "interface", label: "Workspace / 2.0", title: "Your ideas, in motion.", subtitle: "A calmer interface for ambitious teams.", description: "Plan, prototype, and ship from one beautifully connected workspace.", primaryAction: "Try it free", secondaryAction: "Watch a demo", image: images.texture, accent: "#b8f2e6", stats: [{ value: "18k", label: "Active teams" }, { value: "99.9%", label: "Uptime" }], settings: { theme: "dark", alignment: "center", height: "large" } },
  masthead: { heroType: "masthead", label: "Fieldwork / Est. 1987", title: "The world is still wide.", subtitle: "Go find your edge.", description: "Travel goods for long roads, early trains, and the places you did not plan to find.", primaryAction: "Shop field essentials", secondaryAction: "Our materials", image: images.coast, accent: "#f4a261", stats: [{ value: "37", label: "Countries reached" }, { value: "100%", label: "Traceable materials" }], settings: { theme: "light", alignment: "left", height: "fullscreen" } },
  story: { heroType: "story", label: "A living archive", title: "Follow the light north.", subtitle: "Chapter one / The departure", description: "A visual journey through the people, weather, and quiet rituals that shape a coast.", primaryAction: "Begin the journey", secondaryAction: "Skip to chapter 02", image: images.portrait, accent: "#f1c0a8", stats: [{ value: "06", label: "Chapters" }, { value: "08:21", label: "Total read" }], settings: { theme: "dark", alignment: "left", height: "fullscreen" } },
  conversion: { heroType: "conversion", label: "Loved by 8,000+ founders", title: "Your next best decision is closer than you think.", subtitle: "The operating layer for modern work.", description: "Join the teams turning scattered context into clear, confident action.", primaryAction: "Start your free trial", secondaryAction: "Talk to sales", image: images.studio, accent: "#f4a261", stats: [{ value: "14 days", label: "Free, no card" }, { value: "4.8/5", label: "Customer score" }], settings: { theme: "brand", alignment: "center", height: "large" } },
  video: { heroType: "video", label: "Watch / 02:14", title: "See what a different pace feels like.", subtitle: "Designed for the long view.", description: "Press play for a short film about making less, better, and with intention.", primaryAction: "Play the film", secondaryAction: "Explore the work", image: images.architecture, accent: "#e9c46a", stats: [{ value: "4K", label: "Cinematic capture" }, { value: "02:14", label: "Run time" }], settings: { theme: "dark", alignment: "left", height: "fullscreen" } },
}
