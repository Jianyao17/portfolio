type Point = {
  readonly x: number
  readonly y: number
}

let origin: Point | null = null

/** Remembers the centre of the control that switched the locale. */
export const setLocaleWaveOrigin = (element: Element): void => {
  const rect = element.getBoundingClientRect()
  origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

/** Falls back to the viewport centre when the locale changed another way. */
export const getLocaleWaveOrigin = (): Point =>
  origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 }
