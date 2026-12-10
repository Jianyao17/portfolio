import { Fragment, type ReactNode } from 'react'

import type { SectionId } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'

import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Specializations } from './sections/Specializations'

import './tokens.css'

export const GridAresDesign = () => {
  const { content } = useLocale()

  const sections: Partial<Record<SectionId, ReactNode>> = {
    hero: <Hero profile={content.profile} hero={content.hero} />,
    specializations: (
      <Specializations specializations={content.specializations} skills={content.skills} />
    ),
    experience: <Experience experiences={content.experiences} skills={content.skills} />,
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
    <div className="relative isolate min-h-dvh bg-bg text-fg">
      <div className="relative flex min-h-dvh flex-col bg-bg">
        {content.sections.map((sectionId) => {
          const section = sections[sectionId]
          return section ? <Fragment key={sectionId}>{section}</Fragment> : null
        })}

        <Footer profile={content.profile} socials={content.profile.socials} />
      </div>
    </div>
  )
}
