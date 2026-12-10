/**
 * "-" icon (remove card / remove friend).
 * @param {string} [props.ratio="50px"] size
 */
const IconRemoveCard = ({ratio = "50px"}) => {
    return <>
    <img style={{
                    height: ratio,
                    width: ratio
                }} src={import.meta.env.VITE_BASE + "/icons/other/minus.png"}/>
    </>
}

export default IconRemoveCard