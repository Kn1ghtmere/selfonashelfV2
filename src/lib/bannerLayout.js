export const DEFAULT_LAYOUT = {
    iconX: 50,     // incase i forget uh ts is % from left
    iconY: 25,    // % from top
    iconSize: 37,  // icon widht relatib to baner
    textY: 37,  // distance of text from top of banner
    textWidth: 66, // ts is pretty self explanatory
    headingSize: 5.5, // honesly ur dum if u need to write it down
    textSize: 4.5,  // srsly?
    gap: 3, // gap :p
}

export const getLayout = (banner) => ({...DEFAULT_LAYOUT,...banner?.layout })