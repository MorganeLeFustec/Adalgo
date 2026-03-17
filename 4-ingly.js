/*
This function modifies a given word based on its ending.

If the word does not end with "ing",
the function should add "ing" to the end of the word.

If the word already ends with "ing",
the function should add "ly" instead.

The function should return the updated word.

For example:

ingly("play") => return "playing"

ingly("playing") => return "playingly"

ingly("swim") => return "swiming"
*/

export const ingly = (word) => {
    if (word[word.length-1] == "g" && word[word.length-2] == "n" && word[word.length-3] == "i"){
        return word + "ly";
    } else if (word[word.length-1] == "G" && word[word.length-2] == "N" && word[word.length-3] == "I"){
        return word + "LY";
    } else {
        if (word == word.toLowerCase()){
            return word + "ing";
        } else {
            return word + "ING";
        }
    }
};