import React from "react";

import "../../../css/Usability/searchbar.css"

/**
 * Controlled text input for searching cards.
 * @param {string} props.width
 * @param {string} props.searchText current value
 * @param {function} props.handleChangeEvent onChange handler
 */
const SearchBar = ({width, searchText, handleChangeEvent}) => {
    return <>
    <div style={{ width: width}} className={"searchbar d-flex justify-content-center"}>
        <input className=" w-100" defaultValue={"Suche in deiner Kollektion"} value={searchText} onChange={handleChangeEvent} type="text" />
    </div>
        
    </>
}

export default SearchBar