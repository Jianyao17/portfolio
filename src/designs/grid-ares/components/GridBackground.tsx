import { GridCanvas } from './GridCanvas'

export const GridBackground = () => (
  <div
    aria-hidden="true"
    className="ga-grid pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
  >
    <GridCanvas />
    <div className="ga-scanlines absolute inset-0" />
    <div className="ga-grain absolute inset-0" />
  </div>
)
