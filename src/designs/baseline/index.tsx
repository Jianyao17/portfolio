import { Fragment, type ReactNode } from 'react'

import type { SectionId } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'

import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Specializations } from './sections/Specializations'

export const BaselineDesign = () => {
  const { content } = useLocale()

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
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      {content.sections.map((sectionId) => (
        <Fragment key={sectionId}>{sections[sectionId]}</Fragment>
      ))}
      <Footer profile={content.profile} socials={content.profile.socials} />
    </div>
  )
}
