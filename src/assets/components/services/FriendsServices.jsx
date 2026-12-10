import api from "../axios/Api"

/**
 * Backend calls for the friend list.
 */
const FriendUrls = {
    ADDFRIEND: "/friend/add",
    GETFRIEND: "/friend/get",
    REMOVEFRIEND: "/friend/remove"
}

const enviroment = import.meta.env.MODE

/**
 * Loads the friends of the user (POST /friend/get).
 * @param {string} session
 * @returns {Promise<{success: boolean, friends: Array}>} friends with username, status, profile_pic, ...
 */
export async function ServiceGetFriendsListFromUser(session) {
    try{
        if (enviroment == "development" && false){
            return {success: true, friends: dummyDataFriendsList}
        }

        const GetFriendData = {
            "session" : session
        }
        
        const response = await api.post(FriendUrls.GETFRIEND, GetFriendData)

        //console.log(response)

        return {success: response.data.success, friends: response.data.data}


    }catch(e){
        console.error(e)
    }
}

/**
 * Adds a user as friend (POST /friend/add). Not used in the UI yet.
 * @param {string} session
 * @param {string} username
 */
export async function ServiceAddFriend(session, username) {
    try{
        if (enviroment == "development" && false){
            return {success: true, friends: dummyDataFriendsList}
        }

        const AddFriendData = {
            "session" : session,
            "username" : username
        }
        
        const response = await api.post(FriendUrls.ADDFRIEND, AddFriendData)

        //console.log(response)

        return {success: response.data.success, friends: response.data.data}


    }catch(e){
        console.error(e)
    }
}

/**
 * Removes a friend (POST /friend/remove). Not used in the UI yet.
 * @param {string} session
 * @param {string|number} user_id
 */
export async function ServiceRemoveFriend(session, user_id) {
    try{
        if (enviroment == "development" && false){
            return {success: true, friends: dummyDataFriendsList}
        }

        const RemoveFriendData = {
            "session" : session,
            "user_id" : user_id
        }
        
        const response = await api.post(FriendUrls.REMOVEFRIEND, RemoveFriendData)

        //console.log(response)

        return {success: response.data.success, friends: response.data.data}

    }catch(e){
        console.error(e)
    }
}