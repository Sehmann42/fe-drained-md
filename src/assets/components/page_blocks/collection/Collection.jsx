import "../../../css/Collection/collection.css"

/**
 * Generic scrollable grid container. Used for card lists, packs, campaigns,
 * invites and friends.
 * @param {React.ReactNode} props.children grid items
 * @param {number} props.elementsPerRow number of columns
 * @param {string} [props.maxHeight="95%"] height of the grid area
 * @param {string} [props.gap="1rem"] gap between items
 */
const Collection = ({children, elementsPerRow, maxHeight = "95%", gap="1rem"}) => {

    return <>

        <div style={{minHeight: 0, overflow: "hidden"}} className=" flex-grow-1">
            <div className=" h-100 p-3">
                <div style={{height: maxHeight}} className=" collection">
                    <div
                        style={{
                            gridAutoRows: "auto",
                            gridTemplateColumns: "repeat(" + elementsPerRow + ", 1fr)",
                            gap: gap
                        }}

                        className=" 
                        collectionContent
                        overflow-auto
                        h-100 
                        w-100
                        p-2
                        ">
                            {children}
                    </div>
                </div>
                
            </div>
        </div>
    </>
}

export default Collection