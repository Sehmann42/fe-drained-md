/**
 * Gear icon to open the campaign settings.
 * @param {string|number} props.ratio size
 */
const IconCampaignSettings = ({ratio}) => {

    return <>
        <img style={{width:ratio, height:ratio}} src={import.meta.env.VITE_BASE + "/icons/other/setting.png"} />
    </>
}

export default IconCampaignSettings