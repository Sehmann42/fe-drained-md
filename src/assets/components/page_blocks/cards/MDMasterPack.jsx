
import { useEffect, useState } from "react"
import "../../../css/Collection/secretpack.css"
import { GetSecretPackImage } from "../../services/PackServices"

/**
 * Clickable Secret Pack tile with name and image. Uses the wide image if the
 * pack has one, otherwise the normal image, otherwise the card back.
 * @param {object} props.packData pack (pack_id, pack_name, image_url, wide_image_url)
 * @param {function} props.handleClickEventPack called with packData on click
 */
const MDMasterPack = ({packData, handleClickEventPack}) => {
    const [srcLink, setSrcLink] = useState("https://images.ygoprodeck.com/images/cards/back_high.jpg")
    const [hasWideImage, setHasWideImage] = useState(false)


    //const srcLink = (packData.preview) ? "https://images.ygoprodeck.com/images/sets/" + packData.preview + ".jpg" : "https://images.ygoprodeck.com/images/cards/back_high.jpg"

    const handleOnClick = (event) => {
        handleClickEventPack(packData)
    }

    useEffect(() => {
        
        const fetchData = async () => {
                //Deprecated
                //const response = await GetSecretPackImage(packData.pack_name)

                //console.log(packData)
                
                //console.log(packData)

                const imageLink = packData.wide_image_url ? packData.wide_image_url : (packData.image_url ? packData.image_url : "https://images.ygoprodeck.com/images/cards/back_high.jpg")

                setHasWideImage(packData.wide_image_url ? true : false)
                setSrcLink(imageLink)
        }

        fetchData()

        return () => {
            
        };
    }, [packData]);

    return <>
        <div onClick={handleOnClick} className=" secretpack w-100 position-relative justify-content-center flex-column">
            <div className={(hasWideImage ? "img-wrap" : "") + " d-flex justify-content-center"}>
                <img loading="lazy" className={(hasWideImage ? "wide" : "") + " align-self-center"}
                    src={srcLink}
                />
            </div>  

            <span style={{top:"5px",left:"10px"}} className=" position-absolute align-self-center">
                {packData.pack_name}
            </span>
        </div>
    </>
}

export default MDMasterPack
