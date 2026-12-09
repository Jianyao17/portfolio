/**
 * Placeholder content model.
 *
 * The final content model will be defined later. Design variants must render
 * everything through the `content` object exposed by `useLocale()` and must
 * never hardcode portfolio data of their own.
 */
export type SocialLink = {
  readonly label: string
  readonly href: string
}

export type Profile = {
  readonly name: string
  readonly role: string
  readonly tagline: string
  readonly location: string
  readonly email: string
}

export type Project = {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly year: string
  readonly tags: readonly string[]
  readonly href?: string
}

export type SkillGroup = {
  readonly title: string
  readonly items: readonly string[]
}

export type PortfolioContent = {
  readonly profile: Profile
  readonly socials: readonly SocialLink[]
  readonly projects: readonly Project[]
  readonly skillGroups: readonly SkillGroup[]
}
