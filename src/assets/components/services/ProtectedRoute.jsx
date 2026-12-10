import { Navigate } from "react-router-dom";
import { Pages } from "../../enums/EnumsPages";
import { DeleteSessionToken, GetSessionToken } from "./TokenStorage";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

import api from "../axios/Api";

const BASEURL = {
  TOKEN: "/token/"
}

/**
 * Asks the backend (POST /token/) whether the stored session token is still valid.
 * @returns {Promise<object|false>} backend response data, or false on network error
 */
const checkIfTokesIsValid = async () => {
  try{
    const session = GetSessionToken()
    const response = await api.post(BASEURL.TOKEN,{session})
    console.log(response)
    return response.data
  }catch(e){
    console.error(e)
    return false
  }
}

/**
 * Route guard for pages that require a logged-in user.
 * Validates the session token on mount; shows "Loading..." while checking,
 * redirects to the login page (and deletes the token) if it is invalid,
 * otherwise renders its children.
 * @param {{children: React.ReactNode}} props
 */
export default function ProtectedRoute({ children }) {

  const [isValid, setIsValid] = useState(null)

  useEffect(() => {
    const check = async () => {
      const result = await checkIfTokesIsValid()
      console.log(result)
      setIsValid(result)
    }

    check()
  }, [])

  //console.log(isValid)

  if (isValid === null) {
    return <div>Loading...</div>
  }

  if (isValid.data === false) {
    DeleteSessionToken()
    return <Navigate to={Pages.LOGIN} />
  }

  return children
}