/**
 * Bordered, vertically scrollable list container (used for the friend lists in
 * the create campaign dialog).
 * @param {React.ReactNode} props.children
 * @param {string} props.maxHeight
 */
const ListObject = ({children, maxHeight}) => {
    return <>
        <div className=" h-100 ">
            <div className=" overflow-hidden" style={{ height: maxHeight, border: "1px solid white", borderRadius: "10px"}}>
                <div className=" " style={{
                    height: maxHeight,
                    maxHeight: maxHeight
                }} className=" d-flex flex-column overflow-auto p-2">
                    {children}
                </div>
            </div>
        </div>
    </>
}
export default ListObject