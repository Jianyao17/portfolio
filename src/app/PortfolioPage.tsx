// Official "Secrets of the Silent Witch" key visuals (© Matsuri Isora / Nanna Fujimi / Studio Gokumi),
// used as placeholder artwork for this portfolio; replace with licensed art before any public deploy.

import { Fragment, type ReactNode } from 'react'

import { Navbar } from '@/components/layout/Navbar'
import { Starfield } from '@/components/layout/Starfield'
import { Footer } from '@/components/layout/Footer'
import type { SectionId } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Specializations } from '@/sections/Specializations'

export const PortfolioPage = () => {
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
    <div className="relative min-h-dvh bg-bg text-fg">
      <Starfield />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Navbar />
        <main id="main-content">
          {content.sections.map((sectionId) => (
            <Fragment key={sectionId}>{sections[sectionId]}</Fragment>
          ))}
        </main>
        <Footer profile={content.profile} socials={content.profile.socials} />
      </div>
    </div>
  )
}
