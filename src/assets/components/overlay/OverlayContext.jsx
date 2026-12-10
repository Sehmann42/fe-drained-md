import { createContext, useContext } from "react"

/**
 * React context that is filled by <Overlay />.
 */
export const OverlayContext = createContext(null)

/**
 * Hook to access the overlay functions (showCardPreview, hideCardPreview, ...).
 */
export const useOverlay = () => useContext(OverlayContext)
