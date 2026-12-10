
import { useEffect, useRef, useState } from "react"
import "../../../css/Collection/ygocard.css"
import { useOverlay } from "../../overlay/OverlayContext"

/**
 * Displays a single card with its image, a rarity effect (R / SR / UR) and the
 * owned amount. Hovering shows the CardPreviewDialog via the overlay.
 * @param {object} props.cardData card data (image_url, rarity, amount, ...)
 * @param {React.ReactNode} [props.children] extra content, e.g. add/remove buttons
 * @param {string} [props.picRatio="inherit"] image width and height
 */
const YGOCard = ({children, cardData, picRatio = "inherit"}) => {

    const [cardRarity, setCardRarity] = useState("")
    const cardRef = useRef(null)
    const overlay = useOverlay()

    useEffect(() => {

        console.log(cardData)

        const rarity = cardData.rarity

        //console.log(rarity)

        if (rarity == "R"){
            setCardRarity("isR")
        }
        else if (rarity == "SR"){
            setCardRarity("isSR")
        }
        else if (rarity == "UR"){
            setCardRarity("isUR")
        }else{
            setCardRarity("")
        }

    }, [cardData]);

    const handleMouseEnter = () => {
        if (!overlay || !cardRef.current) return
        overlay.showCardPreview(cardData, cardRef.current.getBoundingClientRect())
    }

    const handleMouseLeave = () => {
        overlay?.hideCardPreview()
    }

    return <>
        <div
            ref={cardRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={" ygocard d-flex justify-content-center " + cardRarity}>
            <img style={{width:picRatio, height: picRatio}} loading="lazy"
                src={cardData.image_url}
            ></img>

            <div className=" ygocard-amount">
                {cardData.amount}
            </div>

            {children}
        </div>
    </>
}

export default YGOCard