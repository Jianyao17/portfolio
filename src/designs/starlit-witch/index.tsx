// Official "Secrets of the Silent Witch" key visuals (© Matsuri Isora / Nanna Fujimi / Studio Gokumi),
// used as placeholder artwork for this preview; replace with licensed art before any public deploy.

import { Fragment, useEffect, useState, type ReactNode } from 'react'

import type { SectionId } from '@/content/types'
import { Starfield } from '@/designs/starlit-witch/components/Starfield'
import { useLocale } from '@/i18n/useLocale'

import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Specializations } from './sections/Specializations'
import './tokens.css'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'starlit-witch:theme'

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') {
      return stored
    }
  } catch {
    /* storage may be blocked; fall through to the system preference */
  }

  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export const StarlitWitchDesign = () => {
  const { content } = useLocale()
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const isDark = theme === 'dark'

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage may be blocked; the toggle still works for this session */
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  const sections: Partial<Record<SectionId, ReactNode>> = {
    hero: (
      <Hero
        profile={content.profile}
        hero={content.hero}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    ),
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
    <div
      data-variant="starlit-witch"
      data-theme={theme}
      className="relative min-h-dvh bg-bg text-fg"
    >
      <Starfield isDark={isDark} />
      <div className="relative z-10 flex min-h-dvh flex-col">
        {content.sections.map((sectionId) => (
          <Fragment key={sectionId}>{sections[sectionId]}</Fragment>
        ))}
        <Footer profile={content.profile} socials={content.profile.socials} />
      </div>
    </div>
  )
}
