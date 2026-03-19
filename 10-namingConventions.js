/**
 * Takes a input name formatted in snakecase and return the same name in camelcase.
 *
 * @param {string} str the input name
 * @returns {string} the new output name
 */
//  to_camel_case => toCamelCase
export const toCamelCase = (str) => {
    const words = str.toLowerCase().split("_");

    const first = words.shift(); // first word stays the same
    let result = first;

    for (const word of words) {
        const capitalized = word[0].toUpperCase() + word.slice(1);
        result += capitalized;
    }

    return result;
};

/**
 * Takes a input name formatted in camelcase and return the same name in snakecase.
 *
 * @param {string} str the input name
 * @returns {string} the new output name
*/    
// toSnakeCase => to_snake_case

export const toSnakeCase = (str) => {
    let result = ""
    for (const letter of str){
        if (letter===letter.toLowerCase()){
            result = result + letter;
        } else {
            result = result + "_" + letter.toLowerCase();
        }
    }
    return result
};
