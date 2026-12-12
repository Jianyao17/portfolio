/**
 * Content model for the portfolio.
 *
 * Content is presentation-free: no Tailwind classes, colors, or sizes live here.
 * Prose is stored as `LocalizedText`; proper nouns and brand names stay single
 * strings. Design variants receive the resolved (string) shape through
 * `useLocale().content` and must never import this data directly.
 */

/** Prose in both locales; a missing translation is a compile error. */
export type LocalizedText = {
  readonly id: string
  readonly en: string
}

/** Required format: "YYYY-MM" (e.g. "2024-08"). Never a Date object. */
export type IsoMonth = string

export type DateRange = {
  readonly start: IsoMonth
  /** null = still ongoing. For a single date (e.g. certificate), set end = start. */
  readonly end: IsoMonth | null
}

/**
 * Icon keys only. The UI maps each key to its own SVG asset, so content never
 * depends on an icon pack.
 */
export type IconKey =
  | 'linkedin'
  | 'github'
  | 'instagram'
  | 'x'
  | 'dribbble'
  | 'behance'
  | 'youtube'
  | 'email'
  | 'website'
  | 'link'

export type LinkItem = {
  readonly label: LocalizedText
  readonly href: string
  /** Optional icon; when empty, the UI falls back to an icon derived from href. */
  readonly iconKey?: IconKey
}

export type OrganizationRef = {
  /** Official name, never translated: "Dicoding Indonesia", "PT Contoh". */
  readonly name: string
  readonly href?: string
  readonly logo?: OrganizationLogo
}

export type ImageAsset = {
  /** Result of `import cover from '@/assets/...'` — never an absolute path. */
  readonly src: string
  readonly alt: LocalizedText
  readonly width: number
  readonly height: number
  readonly kind?: 'image' | 'gif' | 'video'
  /** Required when kind is 'video'. */
  readonly poster?: string
  readonly caption?: LocalizedText
  /** true for purely decorative images; alt may then be empty in both locales. */
  readonly decorative?: boolean
}

export type OrganizationLogo = ImageAsset & {
  /** How the logo fills its circular mark. Defaults to 'cover'. */
  readonly fit?: 'cover' | 'contain'
}

export type Place = {
  readonly city: string
  readonly country?: string
  readonly mode?: 'onsite' | 'remote' | 'hybrid'
}

export type SectionId = 'hero' | 'specializations' | 'experience' | 'projects' | 'education'
// 'contact' / 'testimonials' are deferred until their models exist.

// ---- profile, hero & icon links ----

export type Profile = {
  readonly name: string
  /** Brand shown in the navbar; the UI accents the dot. */
  readonly domain: string
  readonly role: LocalizedText
  readonly location: Place
  readonly email: string
  readonly resumeUrl?: string
  readonly socials: readonly SocialLink[]
  readonly avatar?: ImageAsset
}

export type SocialLink = {
  readonly id: string
  readonly label?: LocalizedText
  readonly href: string
  readonly iconKey: IconKey
  /** e.g. "@jianyao" */
  readonly handle?: string
}

export type Hero = {
  readonly headline: LocalizedText
  readonly intro: LocalizedText
  readonly illustration?: ImageAsset
}

// ---- skills & specializations ----

export type SkillId = string

export type SkillIconKey =
  | 'php'
  | 'laravel'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'vue'
  | 'nodejs'
  | 'python'
  | 'dotnet'
  | 'postgresql'
  | 'mysql'
  | 'redis'
  | 'tailwind-css'
  | 'docker'
  | 'github-actions'
  | 'bash'
  | 'git'
  | 'postman'
  | 'pytest'
  | 'phpunit'
  | 'aws'
  | 'server'
  | 'layers'
  | 'pipeline'
  | 'chip'
  | 'openai'
  | 'antigravity'
  | 'claude'
  | 'opencode'

export type SkillCategoryId =
  'frontend' | 'backend' | 'data' | 'devops' | 'tooling' | 'ai' | 'mobile' | 'design' | 'soft'

export type SkillCategory = {
  readonly id: SkillCategoryId
  readonly label: LocalizedText
}

export type Skill = {
  /** Stable reference key: 'react', 'typescript', 'figma'. */
  readonly id: SkillId
  /** Display text: 'React', 'Node.js', 'Figma'. */
  readonly name: string
  readonly categoryId: SkillCategoryId
  readonly iconKey: SkillIconKey
}

export type Specialization = {
  readonly id: string
  readonly title: LocalizedText
  readonly description: LocalizedText
  readonly iconKey: SkillIconKey
  readonly skillIds: readonly SkillId[]
}

// ---- experience ----

export type ExperienceKind =
  'work' | 'internship' | 'freelance' | 'competition' | 'organization' | 'volunteer'

export type Award = {
  readonly rank?: number
  readonly label: LocalizedText
  readonly scope?: LocalizedText
  readonly organizer?: string
}

export type ExperienceEntry = {
  readonly id: string
  readonly kind: ExperienceKind

  /** Headline: a position ("Frontend Intern") or an event ("National Hackathon"). */
  readonly title: LocalizedText
  /** Your role inside it, when different from the title. */
  readonly role?: LocalizedText

  readonly organization: OrganizationRef
  readonly period: DateRange
  readonly location?: Place

  readonly summary: LocalizedText
  readonly highlights?: readonly LocalizedText[]
  readonly skillIds?: readonly SkillId[]

  /** For kind = 'competition'. */
  readonly award?: Award

  /** Screenshots/documentation, possibly more than one. */
  readonly media?: readonly ImageAsset[]
  readonly links?: readonly LinkItem[]

  /** Link to a featured project born from this entry. */
  readonly relatedProjectId?: string
}

// ---- projects ----

export type ProjectCategoryId = string

export type ProjectCategory = {
  readonly id: ProjectCategoryId
  readonly label: LocalizedText
}

/**
 * Every entry is featured work — there is no `featured` flag. If you ever need an
 * archive of older work, add a separate collection instead of a flag.
 */
export type Project = {
  /** Also used as the URL slug. */
  readonly id: string
  readonly title: LocalizedText
  readonly tagline?: LocalizedText
  readonly description: LocalizedText

  /** Filter facet: OR between these ids; filter options come from categories in use. */
  readonly categoryIds: readonly ProjectCategoryId[]
  readonly skillIds: readonly SkillId[]

  /** Card/OG image, kept out of `media[]` so gallery order stays free. */
  readonly cover: ImageAsset
  readonly media?: readonly ImageAsset[]

  readonly links?: readonly LinkItem[]
}

// ---- education ----

export type EducationKind = 'degree' | 'course' | 'certification' | 'training' | 'bootcamp'

export type DegreeInfo = {
  readonly level: 'D3' | 'D4' | 'S1' | 'S2' | 'S3'
  readonly field: LocalizedText
  readonly gpa?: {
    readonly value: number
    readonly scale: number
  }
}

export type Credential = {
  /** Certificate number. */
  readonly id?: string
  /** Verification link. */
  readonly url?: string
  readonly issuedAt?: IsoMonth
  readonly expiresAt?: IsoMonth
  readonly skillIds?: readonly SkillId[]
}

export type EducationEntry = {
  readonly id: string
  readonly kind: EducationKind

  /** "S1 Teknik Informatika" or "Belajar Dasar Pemrograman Web". */
  readonly title: LocalizedText
  readonly institution: OrganizationRef
  readonly period: DateRange
  readonly location?: Place

  readonly description?: LocalizedText
  readonly highlights?: readonly LocalizedText[]

  /** Only for kind = 'degree'. */
  readonly degree?: DegreeInfo
  /** For course/certification/training. */
  readonly credential?: Credential

  /** Certificates, graduation photos, etc. */
  readonly media?: readonly ImageAsset[]
  readonly status?: 'completed' | 'in-progress'
}

// ---- root ----

export type PortfolioContent = {
  readonly schemaVersion: 1
  readonly profile: Profile
  readonly hero: Hero
  readonly specializations: readonly Specialization[]
  readonly skills: readonly Skill[]
  readonly skillCategories: readonly SkillCategory[]
  readonly experiences: readonly ExperienceEntry[]
  readonly projects: readonly Project[]
  readonly projectCategories: readonly ProjectCategory[]
  readonly education: readonly EducationEntry[]
  /** Render order and visibility are owned by content, not by the variant. */
  readonly sections: readonly SectionId[]
}
