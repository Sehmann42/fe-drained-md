/**
 * Available campaign types. The key is the label shown in the UI,
 * the value is the identifier sent to / stored by the backend.
 *   Normal  10 packs per unlocked Secret Pack in the pack simulator
 *   XL      "extra_long": 5 packs per unlocked Secret Pack, Secret Packs stay
 *           available across several openings (see PacksimPage.jsx)
 */
const CampaignTypes = {
    "Normal" : "normal",
    "XL" : "extra_long"
}

export default CampaignTypes