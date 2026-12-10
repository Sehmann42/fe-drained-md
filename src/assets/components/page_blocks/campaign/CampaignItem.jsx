import { useEffect } from "react"
import EditCampaignItem from "./EditCampaignItem"


/**
 * Campaign tile on the campaign selection page with name and players.
 * Clicking it selects the campaign; the settings icon opens the edit modal.
 * @param {{pid, name, players, type}} props.data campaign from the backend
 * @param {function} props.handleOnClickEvent called with (campaign_id, campaign_type)
 * @param {function} props.openCampaignEditModal called with the campaign data
 */
const CampaignItem = ({data, handleOnClickEvent, openCampaignEditModal}) => {

    const CampaignItemData = {
        campaignId: data.pid,
        campaignName: data.name,
        campaignPlayers: data.players ? data.players : [],
        campaignType: data.type
    }

    return <>
    <div style={{ height: "200px" }} className=" card position-relative function-background" style={{width: "17rem;"}}>
        <img onClick={() => handleOnClickEvent(CampaignItemData.campaignId, CampaignItemData.campaignType)} style={{ height: "150px" }} className="card-img-top" src={import.meta.env.VITE_BASE + "/icons/other/campaign_default_pic.png"} alt="Card image cap" /> 
        <div onClick={() => handleOnClickEvent(CampaignItemData.campaignId, CampaignItemData.campaignType)} className="card-body ">
            <h5 style={{color: "white"}} className="">{CampaignItemData.campaignName}</h5>
            <div className=" overflow-auto d-flex flex-column hidden-bar" style={{maxHeight: "100px"}}>
                <b>Spieler:</b> {
                
                    CampaignItemData.campaignPlayers.map((data) => {
                        return <span>{data}</span>
                    })
                
                }
            </div>

            
        </div>
        <EditCampaignItem editCampaignModalData={CampaignItemData} openCampaignEditModal={openCampaignEditModal}/>
    </div>
    
    </>
}

export default CampaignItem