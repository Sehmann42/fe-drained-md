const pageBase = import.meta.env.VITE_BASE

/**
 * URL paths of all pages. Always navigate via these constants instead of
 * hard-coded strings. DECKBUILDER and SECRET are defined but currently have no route.
 */
export const Pages = {
    LOGIN: "/",
    COLLECTION: "/collection",
    PACK_SIM: "/simulator",
    DECKBUILDER: "/builder",
    DECKSELECTOR: "/deckselector",
    PACKSELECTOR: "/packselector",
    CREDITS: "/credits",
    CAMPAIGNS: "/campaigns",
    SECRET: "/pfanne",
    HISTORY: "/history"
}