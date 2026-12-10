// Official "Secrets of the Silent Witch" key visuals (© Matsuri Isora / Nanna Fujimi / Studio Gokumi),
// used as placeholder artwork for this preview; replace with licensed art before any public deploy.

import { Fragment, type ReactNode } from 'react'

import type { SectionId } from '@/content/types'
import { Navbar } from '@/designs/starlit-witch/components/Navbar'
import { Starfield } from '@/designs/starlit-witch/components/Starfield'
import { useLocale } from '@/i18n/useLocale'

import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Specializations } from './sections/Specializations'
import './tokens.css'

export const StarlitWitchDesign = () => {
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
    <div data-variant="starlit-witch" className="relative min-h-dvh bg-bg text-fg">
      <Starfield />
      {/* Page-wide constellation band: it scrolls with the hero, so its mask can
          fade it out below the hero instead of pinning it to the viewport. The
          frame clips the part that runs off the right edge (no sideways scroll). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[46rem] overflow-hidden"
      >
        <div className="sw-chart" />
      </div>
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Navbar />
        {content.sections.map((sectionId) => (
          <Fragment key={sectionId}>{sections[sectionId]}</Fragment>
        ))}
        <Footer profile={content.profile} socials={content.profile.socials} />
      </div>
    </div>
  )
}
