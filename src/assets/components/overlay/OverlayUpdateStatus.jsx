import LoadingSpinny from "../loading_blocks/LoadingSpinny";

/**
 * Small "Update Collection..." popup with spinner in the bottom right corner.
 * Currently hidden (display: none).
 */
const OverlayUpdateStatus = () => {
    return <>
        <div style={{display: "none"}} className=" overlay_laoding w-100 h-100 d-none justify-content-around align-items-center p-2">
            <LoadingSpinny ratio="40px"/>
            <div>
                Update Collection...
            </div>
        </div>
    </>
}

export default OverlayUpdateStatus