/* Write a function named analyze_text that takes a string as argument.

 It will return an object with the following properties:
 - letters: number of alphabetical characters (A–Z, a–z)
 - words: number of words
 - sentences: number of sentences

 A word is defined as a sequence of alphabetical characters.
 A sentence ends with one of the following characters:
 '.', '!' or '?'.

 ⚠️ You are NOT allowed to use:
 - split()
 - Regular expressions

 You must iterate through the string character by character.

 Examples

 This: analyze_text("Hello world.")
 Will return:
 { letters: 10, words: 2, sentences: 1 }

 This: analyze_text("Hello world. How are you?")
 Will return:
 { letters: 19, words: 5, sentences: 2 }

 This: analyze_text("")
 Will return:
 { letters: 0, words: 0, sentences: 0 }
*/

export const analyze_text = (str) => {
    let countLetter = 0;
    let countWord = 1;
    let countSentence = 0;
    for (const elem of str){
        if (elem== "." || elem == "!" || elem == "?"){
            countSentence ++
        } else if (elem == " "){
            countWord ++
        } else {
            countLetter ++
        }
    }
    if (countLetter == 0){
        return {letters : 0, words : 0, sentences : 0}
    } else {
        return {letters : countLetter, words : countWord, sentences : countSentence}
    }
};

