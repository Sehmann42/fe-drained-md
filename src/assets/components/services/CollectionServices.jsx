import api from "../axios/Api";
import { GetCampaignToken } from "./TokenStorage";

/**
 * Backend calls for the card collection of the selected campaign and for the
 * card database. All collection calls send the campaign id from the cookie.
 * `Dummydata` is test data from early development and is not used anymore.
 */
const BackendUrls = {
    GETALLCARDSFROMCOLLECTION: "/collection/",
    ADDCARDTOCOLLECTION:"/addcard/",
    REMOVECARDFROMCOLLECTION:"/removecard/",
    REMOVECARDSFROMCOLLECTION:"/removecards/",
    GETALLCARDSFROMDB:"/allcards",
    EXPORTCOLLECTION:"/collection/export/ydk",
    SYNCTODB:"/docs"
}

const Dummydata = [
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
        {
            name: "Sangan",
            id: 26202165,
            image_url: "https://images.ygoprodeck.com/images/cards/44179224.jpg",
            amount: 4
        },
    ]

// =========================
// CACHE
// =========================

// globale caches
let cardsCache = null
let cardsPromise = null

const collectionCache = new Map()
const collectionPromises = new Map()

/**
 * Loads every card that exists in the card database (GET /allcards).
 * The result is cached in memory for the lifetime of the page, and parallel
 * calls share one request.
 * @returns {Promise<{success: boolean, data?: object, cached?: boolean, error?: Error}>}
 */
export const GetAllCardsFromDB = async () => {

    // Daten bereits vorhanden
    if (cardsCache) {
        return {
            success: true,
            data: cardsCache,
            cached: true
        }
    }

    // Request läuft bereits
    if (cardsPromise) {
        return cardsPromise
    }

    // Neuer Request
    cardsPromise = api
        .get(BackendUrls.GETALLCARDSFROMDB)
        .then((res) => {

            cardsCache = res.data

            return {
                success: true,
                data: res.data,
                cached: false
            }
        })
        .catch((err) => {

            return {
                success: false,
                error: err
            }
        })
        .finally(() => {
            cardsPromise = null
        })

    return cardsPromise
}

/**
 * Loads the user's collection of the selected campaign (POST /collection/).
 * Parallel calls for the same session share one request.
 * @param {string} session
 * @returns {Promise<{success: boolean, data?: {collection: Array}, error?: Error}>}
 */
export const GetAllCardsFromCollection = async (session) => {

    // Cache Hit
    /*
    if (collectionCache.has(session)) {
        return {
            success: true,
            data: collectionCache.get(session),
            cached: true
        }
    }
    */

    // Request läuft bereits
    if (collectionPromises.has(session)) {
        return collectionPromises.get(session)
    }

    const GetAllCardsFromCollection = {
        session: session,
        campaign_id: GetCampaignToken()
    }

    // Neuer Request
    const promise = api
        .post(
            BackendUrls.GETALLCARDSFROMCOLLECTION,
            GetAllCardsFromCollection
        )
        .then((res) => {

            collectionCache.set(session, res.data)
            
            console.log(res.data)

            return {
                success: true,
                data: res.data,
                cached: false
            }
        })
        .catch((err) => {

            return {
                success: false,
                error: err
            }
        })
        .finally(() => {
            collectionPromises.delete(session)
        })

    collectionPromises.set(session, promise)

    return promise
}

/**
 * Legacy helper to update the in-memory collection cache after adding a card.
 * Currently unused (and references an undefined `session` variable).
 */
export const AddCardToCacheCollection = (id, cardData) => {
    if (collectionCache) {
            const tmpCollection = collectionCache.get(session);

            if (tmpCollection?.collection) {

                const existingItem = tmpCollection.collection.find(item => item.id === id);

                if (existingItem) {
                    // Item existiert → amount erhöhen
                    existingItem.amount += 1;
                } else {
                    // Item existiert nicht → neu hinzufügen
                    const collectionItem = {
                        id: id,
                        amount: 1,
                        name: cardData.data.name,
                        image_url: cardData.data.image_url
                    };

                    tmpCollection.collection.push(collectionItem);
                }
            }
        }
}

/**
 * Adds one copy of a card to the collection (POST /addcard/).
 * @param {string} session
 * @param {number} id card id
 * @returns {Promise<{success: boolean, data?: object, error?: Error}>} data contains the added card
 */
export const AddCardToCollection = async (session, id) => {

    const AddCardData = {
        session: session,
        id: id,
        campaign_id: GetCampaignToken()
    }

    try {

        const response = await api.post(
            BackendUrls.ADDCARDTOCOLLECTION,
            AddCardData
        )

        const newCard = response.data
        
        /*

        // Cache aktualisieren
        if (collectionCache.has(session)) {

            const collectionData =
                collectionCache.get(session)

            if (collectionData?.collection) {

                const existingItem =
                    collectionData.collection.find(
                        item => item.id === id
                    )

                if (existingItem) {

                    existingItem.amount += 1

                } else {

                    collectionData.collection.push({
                        id: id,
                        amount: 1,
                        name: newCard.name,
                        image_url: newCard.image_url,
                        rarity: newCard.rarity
                    })
                }

                // Cache neu setzen
                collectionCache.set(
                    session,
                    { ...collectionData }
                )
            }
        }

        */

        return {
            success: true,
            data: newCard
        }

    } catch (err) {

        return {
            success: false,
            error: err
        }
    }
}

/**
 * Removes one copy of a card (POST /removecard/).
 * Legacy single-request variant, replaced by RemoveCardsFromCollection.
 * @param {string} session
 * @param {number} id card id
 */
export const RemoveCardFromCollection = async (session, id) => {
    try{
        //Dev Mode:
        
        /*

        if (import.meta.env.MODE == "development") {
            return { success: true, data: Dummydata }
        }

        */

        const RemoveCardData = {
            session: session,
            id: id,
            campaign_id: GetCampaignToken()
        }

        const response = await api.post(BackendUrls.REMOVECARDFROMCOLLECTION, RemoveCardData)

        return { success: response.data }
    } catch(e) {
        return { success: false, error: e }
    }
}

let cachedCards = []
let removeTimeout = null

/**
 * Removes copies of cards from the collection, batched (POST /removecards/).
 * Every call adds the id to a queue; 500 ms after the last call all queued ids
 * are sent in one request. This keeps fast repeated clicks on "remove" cheap.
 * @param {string} session
 * @param {number} id card id
 * @returns {Promise<{success: boolean, error?: Error}>}
 */
export const RemoveCardsFromCollection = async (session, id) => {
    

    try {

        cachedCards.push(id)

        // alten Timer zurücksetzen
        if (removeTimeout) {
            clearTimeout(removeTimeout)
        }

        // Promise zurückgeben
        return new Promise((resolve) => {

            removeTimeout = setTimeout(async () => {
                try {

                    const cardsToRemove = [...cachedCards]

                    // Cache direkt leeren
                    cachedCards = []

                    const RemoveCardsFromCollectionData = {
                        session: session,
                        ids: cardsToRemove,
                        campaign_id: GetCampaignToken()
                    }

                    const response = await api.post(
                        BackendUrls.REMOVECARDSFROMCOLLECTION,
                        RemoveCardsFromCollectionData
                    )

                    resolve({
                        success: response.data
                    })

                } catch (e) {
                    resolve({
                        success: false,
                        error: e
                    })
                }
            }, 500) // wartet 500ms nach letztem Spam-Klick
        })

    } catch (e) {
        console.log(e)

        return {
            success: false,
            error: e
        }
    }
}

/**
 * Triggers a sync of the collection to the YGO database (POST /docs). Not used in the UI.
 * @param {string} session
 */
export const SyncCollectionToYGODB = async (session) => {
    try{

        const response = await api.post(BackendUrls.SYNCTODB, {session})

    }catch(e){
        return { success: false, error: e}
    }
}

/**
 * Exports the collection of the selected campaign as YDK deck file
 * (POST /collection/export/ydk).
 * @param {string} session
 * @returns {Promise<{success: boolean, data?: string, error?: Error}>} data is the .ydk file content
 */
export const ExportCollection = async (session) => {
    try{
        const response = await api.post(BackendUrls.EXPORTCOLLECTION, {session: session, campaign_id: GetCampaignToken()})

        return {success: true, data: response.data}
    }catch(e){
        return { success: false, error: e}
    }
}