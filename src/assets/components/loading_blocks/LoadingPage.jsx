import LoadingSpinny from "./LoadingSpinny"
import "../../../assets/css/Usability/loadingPage.css"

/**
 * Full-size loading placeholder (spinner + "Loading...").
 * Used while pages are lazy-loaded and while data is fetched.
 */
function LoadingPage() {
    return <>
    <div style={{minHeight: "400px"}} className=" h-100 d-flex justify-content-center align-items-center">
        <div className=" d-flex justify-content-center flex-column">
            <LoadingSpinny />

            <h2 style={{marginTop: "50px"}} className=" align-self-center">
                Loading...
            </h2>
        </div>
        
    </div>
    </>
}

export default LoadingPage