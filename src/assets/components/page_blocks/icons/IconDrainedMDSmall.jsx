/**
 * Small Drained MD logo.
 * @param {string} props.ratio size
 */
const IconDrainedMDSmall = ({ratio}) => {

    return <>
        <img style={{width: ratio, height: ratio}} src={import.meta.env.VITE_BASE + "/icons/other/drained_md_icon_small.png"} />
    </>
}


export default IconDrainedMDSmall