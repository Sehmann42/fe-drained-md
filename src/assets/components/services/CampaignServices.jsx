
import api from "../axios/Api"
import { GetSessionToken, GetCampaignToken } from "./TokenStorage"

const enviroment = import.meta.env.MODE

/**
 * Backend calls for campaigns: create, list, rename, delete, invites and history.
 * The dummyData* arrays below are leftovers from offline development and are
 * currently disabled (`enviroment == "development" && false`).
 */
const CampaignUrls = {
    CREATE: "/campaign/create",
    GET: "/campaign/get",
    UPDATE_NAME: "/campaign/rename",
    DELETE_CAMPAIGN: "/campaign/delete",
    INVITE_TO_CAMPAIGN: "/campaign/invite",
    GET_ALL_INVITES: "/campaign/get/invites",
    ACCEPT_CAMPAIGN: "/campaign/accept",
    GET_FRIENDS: "/friend/get",
    ADD_FRIEND: "/friend/add",
    REMOVE_FRIEND: "/friend/remove",
    HISTORY: "/campaign/history"
}

const dummyDataCampaings = [
    {
        name: "Test Campaign 1",
        players: ["test_user_1","test_user_2","test_user_3","test_user_1","test_user_2","test_user_3","test_user_1","test_user_2","test_user_3"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_2"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_4"]
    },
    {
        name: "Test Campaign 1",
        players: ["test_user_1","test_user_2","test_user_3"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_2"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_4"]
    },
    {
        name: "Test Campaign 1",
        players: ["test_user_1","test_user_2","test_user_3"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_2"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_4"]
    },
    {
        name: "Test Campaign 1",
        players: ["test_user_1","test_user_2","test_user_3"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_2"]
    },
    {
        name: "Test Campaign 2",
        players: ["test_user_1","test_user_4"]
    },
]

const dummyDataInvites = [
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
    {
        campaign_name:"Test Campaign 3",
        invite_by:"test_user_2"
    },
]

const dummyDataFriendsList = [
    "test_user_2", "test_user_3", "test_user_2", "test_user_3", "test_user_2", "test_user_3"
]

/**
 * Creates a new campaign (POST /campaign/create).
 * @param {string} campaignName
 * @param {string} session
 * @param {string} type campaign type (see EnemsCampaignTypes.jsx)
 * @returns {Promise<AxiosResponse>} response.data.campaign_id holds the new id
 */
export async function ServiceCreateCampaign(campaignName, session, type) {
    const CreateData = {
        campaign_name : campaignName,
        session : session,
        type: type
    }

    const response = await api.post(CampaignUrls.CREATE, CreateData)

    return response
}

/**
 * Invites users to a campaign (POST /campaign/invite).
 * @param {string} session
 * @param {Array<string|number>} users ids of the invited users
 * @param {string|number} campaign_id
 */
export async function ServiceInviteUsersToCampaign(session, users, campaign_id){
    const InviteData = {
        session : session,
        users : users,
        campaign_id: campaign_id
    }

    const response = await api.post(CampaignUrls.INVITE_TO_CAMPAIGN, InviteData)
    return response
}

/**
 * Loads all campaigns the user takes part in (POST /campaign/get).
 * @param {string} session
 * @returns {Promise<{success: boolean, data: Array}>} campaigns in `data` (pid, name, players, type)
 */
export async function ServiceGetCampaignsFromUser(session) {

    const GetCampaignData = {
        session: session
    }

    try {
        if (enviroment == "development" && false){
            return {success: true, campaigns: dummyDataCampaings}
        }

        const response = await api.post(CampaignUrls.GET,GetCampaignData)

        if (response.data.success == true){
            return response.data
        }else{
            throw new Error("Backend Error : " + response.data.error)
        }
    }catch(e){
        console.log(e)
    }
}

/**
 * Loads the open campaign invites of the user (POST /campaign/get/invites).
 * @param {string} session
 * @returns {Promise<{success: boolean, invites: Array}>}
 */
export async function ServiceGetInvitesFromUser(session) {

    try {
        
        if (enviroment == "development" && false){
            return {success: true, invites: dummyDataInvites}
        }

        const GetInviteData = {
            "session" : session
        }

        const response = await api.post(CampaignUrls.GET_ALL_INVITES, GetInviteData)

        return {success: true, invites: response.data.data}

    }catch(e){
        console.log(e)
    }
}

/**
 * Accepts a campaign invite (POST /campaign/accept).
 * @param {string} session
 * @param {string|number} invite_id
 */
export async function ServiceAcceptInviteToCampaign(session, invite_id) {

    try{
        if (enviroment == "development" && false){
            return {success: true, friends: dummyDataFriendsList}
        }

        const AcceptInviteData = {
            "session" : session,
            "invite_id" : invite_id
        }
        
        const response = await api.post(CampaignUrls.ACCEPT_CAMPAIGN, AcceptInviteData)

        return response.data
    }catch(e){
        console.error(e)
    }
}

/**
 * Deletes a campaign (POST /campaign/delete).
 * @param {string} session
 * @param {string|number} campaign_id
 */
export async function ServiceDeleteCampaign(session, campaign_id) {
    try{
        if (enviroment == "development" && false){
            return {success: true, friends: dummyDataFriendsList}
        }

        const DeleteCampaignData = {
            "session" : session,
            "campaign_id" : campaign_id
        }
        
        const response = await api.post(CampaignUrls.DELETE_CAMPAIGN, DeleteCampaignData)

        return response.data
    }catch(e){
        console.error(e)
    }
}

/**
 * Renames a campaign (POST /campaign/rename).
 * @param {string} session
 * @param {string|number} campaign_id
 * @param {string} campaign_name new name
 */
export async function ServiceRenameCampaign(session, campaign_id, campaign_name) {
    try{
        if (enviroment == "development" && false){
            return {success: true, friends: dummyDataFriendsList}
        }

        const RenameData = {
            "session" : session,
            "campaign_id" : campaign_id,
            "campaign_name" : campaign_name
        }
        
        const response = await api.post(CampaignUrls.UPDATE_NAME, RenameData)

        console.log(response)

        return response.data
    }catch(e){
        console.error(e)
    }
}

/**
 * Loads the pack opening history of the selected campaign (POST /campaign/history).
 * Uses the session and campaign id stored in the cookies.
 * @returns {Promise<object>} data[0].history is a JSON string: an array of openings,
 * each opening an array of packs ({pack_name, cards})
 */
export async function ServiceGetCampaignHistory() {
    try{
        const HistoryDataRequest = {
            session: GetSessionToken(),
            campaign_id: GetCampaignToken()
        }

        //console.log(GetCampaignToken())

        const response = await api.post(CampaignUrls.HISTORY, HistoryDataRequest)
        //console.log(response)

        return response.data
    }catch(e){
        console.error(e)
    }
}

