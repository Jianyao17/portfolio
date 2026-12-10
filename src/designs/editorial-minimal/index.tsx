import { Fragment, useEffect, useState, type ReactNode } from 'react'

import type { SectionId } from '@/content/types'
import { useLocale } from '@/i18n/useLocale'

import { GroundLayer } from './components/GroundLayer'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Specializations } from './sections/Specializations'
import './tokens.css'

type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'editorial-minimal:theme'

const readStoredTheme = (): Theme | null => {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') {
    return 'dark'
  }

  const stored = readStoredTheme()
  if (stored !== null) {
    return stored
  }

  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'dark'
  }
}

export const EditorialMinimalDesign = () => {
  const { content } = useLocale()
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const isDark = theme === 'dark'

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      return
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
      data-variant="editorial-minimal"
      data-theme={theme}
      className="relative isolate min-h-dvh bg-bg text-fg"
    >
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
