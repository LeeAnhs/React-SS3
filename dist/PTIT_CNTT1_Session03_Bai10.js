"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findLongestWord(str) {
    const words = str.split(' ');
    let longest = '';
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        let alert = false;
        for (let j = 0; j < word.length; j++) {
            for (let k = j + 1; k < word.length; k++) {
                if (word[j] === word[k]) {
                    alert = true;
                    break;
                }
            }
            if (alert) {
                break;
            }
        }
        if (!alert && word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
console.log(findLongestWord("hello world apple banana orange pumpkin cucumber"));
//# sourceMappingURL=PTIT_CNTT1_Session03_Bai10.js.map