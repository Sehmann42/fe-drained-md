import React from "react";

import "../../../../assets/css/Basket/basket.css"

/**
 * Scrollable container for the basket items on the pack selection page.
 * @param {React.ReactNode} props.children BasketItem elements
 * @param {string} [props.maxHeight="95%"]
 */
const Basket = ({children,goToPackSim, maxHeight = "95%"}) => {

    const handleOnClick = (event) => {
        goToPackSim()
    }

    return <>
        <div className="h-100">
            <div style={{maxHeight:maxHeight}}>
                <div className=" h-100 overflow-auto">
                    {children}
                </div>
            </div>
        </div>
    </>
}

export default Basket