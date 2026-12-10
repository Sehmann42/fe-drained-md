/**
 * Names of the cookies used to persist client state (see services/TokenStorage.jsx).
 *   SESSION   session token returned by the backend after login
 *   CAMPAIGN  id of the currently selected campaign
 *   TYPE      type of the currently selected campaign (see EnemsCampaignTypes.jsx)
 */
export const StorageCookies = {
    SESSION: "session",
    CAMPAIGN: "campaign",
    TYPE: "type"
}