import { Fragment, type ReactNode } from 'react'

import type { SectionId } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'
import { useTheme } from '@/lib/theme'

import { GroundLayer } from './components/GroundLayer'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Specializations } from './sections/Specializations'
import './tokens.css'

export const EditorialMinimalDesign = () => {
  const { content } = useLocale()
  const { theme } = useTheme()

  const sections: Partial<Record<SectionId, ReactNode>> = {
    hero: <Hero profile={content.profile} hero={content.hero} />,
    specializations: (
      <Specializations specializations={content.specializations} skills={content.skills} />
    ),
    experience: <Experience experiences={content.experiences} />,
    projects: (
      <Projects
        projects={content.projects}
        categories={content.projectCategories}
        skills={content.skills}
      />
    ),
    education: <Education education={content.education} />,
  }

  return (
    <div data-variant="editorial-minimal" className="relative isolate min-h-dvh bg-bg text-fg">
      <GroundLayer key={theme} />

      <div className="relative flex min-h-dvh flex-col">
        {content.sections.map((sectionId) => (
          <Fragment key={sectionId}>{sections[sectionId]}</Fragment>
        ))}
        <Footer profile={content.profile} />
      </div>
    </div>
  )
}
