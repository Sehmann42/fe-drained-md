/**
 * Header icon for the history page.
 * @param {string} props.ratio size
 */
const IconCampaignHistory = ({ratio}) => {

    return <>
        <img style={{width: ratio, height: ratio}} src={import.meta.env.VITE_BASE + "/icons/other/campaign.png"} />
    </>
}

export default IconCampaignHistory