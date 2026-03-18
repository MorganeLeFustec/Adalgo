/**
 * This function tries to use french inclusive notation instead of masculine or feminine gender in sentences.
 * *This is a simplified version that focuses on simple pronouns replacement.*
 * The function should :
 * - replace il, elle by iel
 * - replace ils, elles by iels
 * - replace ceux, celle by celleux
 * Be carreful to properly handle edge cases from tests.
 * @param {string} text
 */
export const inclusify = (text) => {
    return text.replaceAll("Ils","Iels").replaceAll("Elles","Iels").replaceAll(" ils"," iels").replaceAll(" elles"," iels").replaceAll("Il","Iel").replaceAll("Elle","Iel").replaceAll(" il"," iel").replaceAll(" elle"," iel").replaceAll("Celle","Celleux").replaceAll("Ceux","Celleux").replaceAll(" celle"," celleux").replaceAll(" ceux"," celleux")   
}