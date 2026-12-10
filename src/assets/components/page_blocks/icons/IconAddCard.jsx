/**
 * "+" icon (add card / add friend).
 * @param {string} [props.ratio="50px"] size
 */
const IconAddCard = ({ratio = "50px"}) => {
    return <>
        <img style={{   height: ratio,
                        width: ratio
                    }} src={import.meta.env.VITE_BASE + "/icons/other/add.png"} />
    </>
}

export default IconAddCard