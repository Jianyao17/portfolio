import { useLocale } from '@/i18n/useLocale'

import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'

export const BaselineDesign = () => {
  const { content } = useLocale()

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      <Hero profile={content.profile} />
      <Projects projects={content.projects} />
      <Footer profile={content.profile} socials={content.socials} />
    </div>
  )
}
