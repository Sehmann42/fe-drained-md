/**
 * Header icon for the campaign selection.
 * @param {string} [props.ratio="50px"] size
 */
const IconCampaignCollection = ({ratio = "50px"}) => {

    return <>
        <img style={{width: ratio, height: ratio}} src={import.meta.env.VITE_BASE + "/icons/other/folders.png"} />
    </>
}

export default IconCampaignCollection
