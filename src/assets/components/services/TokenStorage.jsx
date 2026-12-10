import Cookies from "js-cookie"

import { StorageCookies } from '../../enums/EnumsCookies.jsx';

/**
 * Cookie helpers for the client-side state that has to survive page reloads:
 * the session token, the selected campaign id and the selected campaign type.
 * All cookies are stored with a very long expiry; logout / campaign switch removes them.
 *
 * Stores the session token returned by the login endpoint.
 */
export const SetSessionToken = (session) => {
    Cookies.set(StorageCookies.SESSION, 
                    session, 
                    {expires: 200000})
}

/**
 * @returns {string|undefined} the current session token
 */
export const GetSessionToken = () => {
    return Cookies.get(StorageCookies.SESSION)
}

/**
 * Removes the session token (used on logout or when the token is invalid).
 */
export const DeleteSessionToken = () => {
    Cookies.remove(StorageCookies.SESSION)
}

/**
 * Stores the id of the campaign the user selected.
 */
export const SetCampaignToken = (campaign_id) => {
    Cookies.set(StorageCookies.CAMPAIGN, 
                    campaign_id, 
                    {expires: 200000})
}

/**
 * @returns {string|undefined} id of the selected campaign
 */
export const GetCampaignToken = () => {
    return Cookies.get(StorageCookies.CAMPAIGN)
}

/**
 * Removes the selected campaign id (e.g. when going back to the campaign selection).
 */
export const DeleteCampaignToken = () => {
    Cookies.remove(StorageCookies.CAMPAIGN)
}

/**
 * Stores the type of the selected campaign (see EnemsCampaignTypes.jsx).
 */
export const SetCampaignType = (campaign_type) => {
    Cookies.set(StorageCookies.TYPE, 
                    campaign_type, 
                    {expires: 200000})
}

/**
 * @returns {string|undefined} type of the selected campaign
 */
export const GetCampaignType = () => {
    return Cookies.get(StorageCookies.TYPE)
}

/**
 * Removes the stored campaign type.
 */
export const DeleteCampaignType = () => {
    Cookies.remove(StorageCookies.TYPE)
}