import api from "../axios/Api";
import { GetCampaignToken, GetSessionToken } from "./TokenStorage";

/**
 * Backend calls for Secret Packs and pack openings.
 * `Dummydata`, `DummydataSim` and `DummyDataMasterPackImage` are test data
 * from early development and are not used anymore.
 */
const BackendUrls = {
    GETALLSECRETPACKS : "/secretpacks/",
    GETSECRETPACKSIMAGE : "/secretpacksimage/",
    GETSECRETPACKSFROMCARD : "/secretpacks/",
    OPENPACKFROMSECRETPACK : "/openpacks/"
}

const Dummydata = [
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
        {
            packName: "Master Pack",
            preview: "Master_Pack",
            id:1
        },
        {
            packName: "Beyond the Next Level",
            preview: "",
            id:2
        },
        {
            packName: "Aerial Superiority",
            preview: "Aerial_Superiority",
            id:3
        },
]

const DummydataSim = [
    {
        packName: "Master Pack",
        cards: [
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },

                ]
            },
        ]
    },
    {
        packName: "Master Pack",
        cards: [
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "UR",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },
                    {
                        pack_name: "Legends of Kev",
                        pack_type: "Secret Pack"
                    },
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
        ]
    },
    {
        packName: "Master Pack",
        cards: [
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "SR",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },
                    {
                        pack_name: "Legends of Kev",
                        pack_type: "Secret Pack"
                    },
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "SR",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },
                    {
                        pack_name: "Legends of Smeff",
                        pack_type: "Secret Pack"
                    },
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "SR",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },
                    {
                        pack_name: "Legends of Legends",
                        pack_type: "Secret Pack"
                    },
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "UR",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },
                    {
                        pack_name: "Legends of Kev",
                        pack_type: "Secret Pack"
                    },
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "UR",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    },
                    {
                        pack_name: "Legends of Zeldas",
                        pack_type: "Secret Pack"
                    },
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
            {
                name: "Sangan",
                id: 26202165,
                image_url: "https://images.ygoprodeck.com/images/cards/55144522.jpg",
                rarity: "R",
                packs: [
                    {
                        pack_name: "Master Pack",
                        pack_type: "Normal Pack"
                    }
                ]
            },
        ]
    }
            
]

const DummyDataMasterPackImage = {
    "Blessings of Nature":
    {
        image_url: "https://ms.yugipedia.com//c/c5/Blessings_of_Nature-Pack-Master_Duel.png"
    },
    "Master Pack" : {
        image_url: "https://images.ygoprodeck.com/images/sets/Master_Pack.jpg"
    }
}

const packImageCache = new Map()

/**
 * Loads the image URL of a Secret Pack (POST /secretpacksimage/), cached per pack name.
 * Deprecated: pack data from the backend now already contains image_url.
 * @param {string} packName
 */
export const GetSecretPackImage = async (packName) => {

    const cached = packImageCache.get(packName)
    if (cached) {
        return cached
    }

    const promise = (async () => {
        try {

            const response = await api.post(
                BackendUrls.GETSECRETPACKSIMAGE,
                {
                    session: GetSessionToken(),
                    secret_pack: packName
                }
            )

            const result = {
                success: true,
                data: response.data
            }

            return result

        } catch (e) {
            return { success: false, error: e }
        }
    })()

    packImageCache.set(packName, promise)

    return promise
}

/**
 * Loads all Secret Packs (GET /secretpacks/).
 * @param {string} session (currently not sent)
 * @returns {Promise<{success: boolean, response?: AxiosResponse, error?: Error}>}
 *          the packs are in response.data (pack_id, pack_name, image_url, wide_image_url)
 */
export const GetAllSecretPacks = async (session) => {
    try{
        //Dev Mode:

        /*
        
        if (import.meta.env.MODE == "development") {
            return { success: true, data: Dummydata }
        }
        */

        const response = await api.get(BackendUrls.GETALLSECRETPACKS)

        return  { success: true, response: response }
    } catch(e) {
        return { success: false, error: e }
    }
}

/**
 * Unfinished / unused: meant to load the Secret Packs a card can be found in.
 */
export const GetSecretPacksFromCard = (session, cardId) => {
    try{
        const response = api.get(BackendUrls.GETSECRETPACKSFROMCARD, {session})

        return { success: true, data: response.data }
    } catch(e) {
        return { success: false, error: e }
    }
}

/**
 * Unfinished / unused single-pack variant of GetCardsFromSecretPacks.
 * Does not work as is (`openPackPromise` and `response` are not defined).
 */
export const GetCardsFromSecretPack = (session, secretpackId, amount) => {
    try{

        console.log("promise check ich nicht mehr brudi")
        console.log(openPackPromise)

        if (openPackPromise) {
            return openPackPromise
        }

        const OpenSecretPackData = {
            session: session,
            secretpackId: secretpackId,
            amount: amount
        }

        openPackPromise = api.post(BackendUrls.OPENPACKFROMSECRETPACK, OpenSecretPackData).then((res) => {
            return {
                success:true,
                data:res.data
            }
        }).finally(()=> {
            openPackPromise = null
        })

        return { success: true, data: response.data }
    } catch(e) {
        return { success: false, error: e }
    }
}

const openPackPromises = new Map()

/**
 * Opens packs and returns their cards (POST /openpacks/).
 * Only one request per session runs at a time; a second call while the first
 * is pending returns the same promise (protects against double clicks and
 * React StrictMode double effects).
 * @param {string} session
 * @param {Array<{pack_id: number, amount: number}>} secretPacks packs to open
 * @returns {Promise<{success: boolean, data?: Array, unlocked_packs?: Array, error?: Error}>}
 *          data: opened packs ({packName, cards}), unlocked_packs: all Secret Packs with id and image
 */
export const GetCardsFromSecretPacks = async (session, secretPacks) => {
    // Gibt es bereits einen laufenden Request für diese Session?
    if (openPackPromises.has(session)) {
        console.log("Bestehenden Promise zurückgeben")
        return openPackPromises.get(session)
    }

    console.log("Neuen Request starten")

    const OpenSecretPackData = {
        session: session,
        secretpacks: secretPacks,
        campaign_id: GetCampaignToken()
    }

    const promise = api
        .post(
            BackendUrls.OPENPACKFROMSECRETPACK,
            OpenSecretPackData
        )
        .then((res) => {
            return {
                success: true,
                data: res.data.packs,
                unlocked_packs: res.data.unlocked_secret_packs
            }
        })
        .catch((error) => {
            return {
                success: false,
                error
            }
        })
        .finally(() => {
            // Request ist fertig -> Promise wieder entfernen
            openPackPromises.delete(session)
        })

    // Promise sofort speichern
    openPackPromises.set(session, promise)

    return promise
}
